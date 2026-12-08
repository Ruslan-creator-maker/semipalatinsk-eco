import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { TerrainData } from './loadTerrain';
import type { SceneMasks } from './classify';
import type { SceneLayers } from './overlay';
import { buildAfterCanvas } from './afterTexture';

export type CompareMode = 'before' | 'after' | 'compare';
export interface ViewCmd { type: 'top' | 'persp'; n: number }

interface SceneProps {
  data: TerrainData;
  masks: SceneMasks;
  exaggeration: number;
  mode: CompareMode;
  split: number; // 0..1: слева BEFORE, справа AFTER
  layers: SceneLayers;
  segments: number;
  viewCmd: ViewCmd;
  onPick: (u: number, v: number) => void;
  onSatMissing?: (missing: boolean) => void;
}

/** Делает материал «разрезаемым»: фрагменты левее линии сравнения отбрасываются (экранное пространство). */
function hookSplit<T extends THREE.Material>(mat: T, uniform: { value: number }, key: string): T {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uSplit = uniform;
    sh.fragmentShader = 'uniform float uSplit;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\n  if (gl_FragCoord.x < uSplit) discard;');
  };
  mat.customProgramCacheKey = () => key;
  return mat;
}

function Terrain({ data, masks, exaggeration, mode, split, layers, segments, viewCmd, onPick }: SceneProps) {
  const sizeKm = data.groundSizeM / 1000;
  const n = masks.n;
  const { camera, controls } = useThree();
  const splitUniform = useMemo(() => ({ value: 0 }), []);

  const yAt = (fx: number, fy: number) => {
    const sx = Math.round(fx * (data.width - 1)), sy = Math.round(fy * (data.height - 1));
    return ((data.heights[sy * data.width + sx] - data.minH) / 1000) * exaggeration;
  };

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(sizeKm, sizeKm, segments, segments);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);
    const range = Math.max(1, data.maxH - data.minH);
    for (let i = 0; i <= segments; i++) for (let j = 0; j <= segments; j++) {
      const idx = i * (segments + 1) + j;
      const sx = Math.round((j / segments) * (data.width - 1));
      const sy = Math.round((i / segments) * (data.height - 1));
      const h = data.heights[sy * data.width + sx];
      pos.setY(idx, ((h - data.minH) / 1000) * exaggeration);
      const t = (h - data.minH) / range;
      colors[idx * 3] = 0.25 + 0.55 * t; colors[idx * 3 + 1] = 0.35 + 0.35 * (1 - Math.abs(t - 0.4)); colors[idx * 3 + 2] = 0.2 + 0.3 * t;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, [data, exaggeration, segments, sizeKm]);

  const satTexture = useMemo(() => {
    if (!data.satCanvas) return null;
    const tex = new THREE.CanvasTexture(data.satCanvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [data]);

  const afterTexture = useMemo(() => {
    const tex = new THREE.CanvasTexture(buildAfterCanvas(data, masks, layers));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [data, masks, layers]);

  const afterMat = useMemo(
    () => hookSplit(new THREE.MeshStandardMaterial({ map: afterTexture, roughness: 1, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), splitUniform, 'split-after'),
    [afterTexture, splitUniform],
  );
  const vegMat = useMemo(() => hookSplit(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1 }), splitUniform, 'split-veg'), [splitUniform]);
  const poleMat = useMemo(() => hookSplit(new THREE.MeshStandardMaterial({ color: '#5b8db8', roughness: 0.6 }), splitUniform, 'split-pole'), [splitUniform]);
  const lampMat = useMemo(() => hookSplit(new THREE.MeshStandardMaterial({ color: '#ffd27a', emissive: '#ffb84d', emissiveIntensity: 1.2 }), splitUniform, 'split-lamp'), [splitUniform]);

  // стилизованная растительность (не в масштабе): кластеры на степи и вдоль берегов
  const vegPoints = useMemo(() => {
    const arr: { x: number; y: number; z: number; s: number; c: number }[] = [];
    let seed = 12345;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = 2; i < n - 2; i += 4) for (let j = 2; j < n - 2; j += 4) {
      const p = i * n + j;
      const inShore = masks.shore[p], inVeg = masks.veg[p];
      if (!inShore && !inVeg) continue;
      const cluster = 0.5 + 0.5 * Math.sin(j * 0.045) * Math.cos(i * 0.038);
      if (rnd() > (inShore ? 0.75 : 0.22 * cluster)) continue;
      const fx = j / (n - 1), fy = i / (n - 1);
      arr.push({ x: (fx - 0.5) * sizeKm, y: yAt(fx, fy), z: (fy - 0.5) * sizeKm, s: 0.6 + rnd() * 0.8, c: rnd() });
      if (arr.length >= 6000) return arr;
    }
    return arr;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [masks, exaggeration, sizeKm, data]);

  const instRef = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = instRef.current;
    if (!m) return;
    const d = new THREE.Object3D();
    const col = new THREE.Color();
    vegPoints.forEach((v, k) => {
      d.position.set(v.x, v.y + 0.02 * v.s, v.z);
      d.scale.setScalar(v.s);
      d.updateMatrix();
      m.setMatrixAt(k, d.matrix);
      col.setHSL(0.27 + 0.05 * v.c, 0.5, 0.26 + 0.12 * v.c);
      m.setColorAt(k, col);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [vegPoints]);

  // посты мониторинга: на самых крупных огороженных участках и у водоёмов
  const stations = useMemo(() => {
    const top = (arr: { cx: number; cy: number; areaPx: number }[], k: number) => [...arr].sort((a, b) => b.areaPx - a.areaPx).slice(0, k);
    return [...top(masks.restrictedComps, 3), ...top(masks.waterComps, 2)].map((c) => {
      const fx = c.cx / (n - 1), fy = c.cy / (n - 1);
      return { x: (fx - 0.5) * sizeKm, y: yAt(fx, fy), z: (fy - 0.5) * sizeKm };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [masks, exaggeration, sizeKm, data]);

  useFrame((state) => {
    const wPx = state.size.width * state.viewport.dpr;
    splitUniform.value = mode === 'before' ? 1e9 : mode === 'after' ? -1 : split * wPx;
  });

  useEffect(() => {
    if (viewCmd.n === 0) return;
    if (viewCmd.type === 'top') camera.position.set(0, sizeKm * 0.9, 0.001);
    else camera.position.set(0, sizeKm * 0.3, sizeKm * 0.5);
    const c = controls as unknown as { target: THREE.Vector3; update: () => void } | null;
    c?.target.set(0, 0, 0);
    c?.update();
    camera.lookAt(0, 0, 0);
  }, [viewCmd, camera, controls, sizeKm]);

  useEffect(() => () => { geometry.dispose(); }, [geometry]);
  useEffect(() => () => { satTexture?.dispose(); }, [satTexture]);
  useEffect(() => () => { afterTexture.dispose(); afterMat.dispose(); }, [afterTexture, afterMat]);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 4) return;
    e.stopPropagation();
    if (e.uv) onPick(e.uv.x, 1 - e.uv.y);
  };

  const L = sizeKm * 0.7;
  return (
    <>
      <hemisphereLight args={['#bcd0e6', '#4a4638', 0.55]} />
      <directionalLight
        position={[sizeKm * 0.6, sizeKm * 0.35, sizeKm * 0.3]}
        intensity={2.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-L} shadow-camera-right={L} shadow-camera-top={L} shadow-camera-bottom={-L}
        shadow-camera-near={0.1} shadow-camera-far={sizeKm * 3}
        shadow-bias={-0.0005}
      />
      <mesh geometry={geometry} castShadow receiveShadow onClick={handleClick}>
        <meshStandardMaterial map={satTexture ?? undefined} vertexColors={!satTexture} roughness={1} metalness={0} />
      </mesh>
      <mesh geometry={geometry} material={afterMat} receiveShadow renderOrder={1} />

      <instancedMesh key={vegPoints.length} ref={instRef} args={[undefined, undefined, vegPoints.length]} material={vegMat} castShadow visible={layers.vegetation || layers.shore}>
        <coneGeometry args={[0.012, 0.045, 5]} />
      </instancedMesh>

      {layers.monitoring && stations.map((s, k) => (
        <group key={k} position={[s.x, s.y, s.z]}>
          <mesh material={poleMat} position={[0, 0.07, 0]} castShadow><cylinderGeometry args={[0.004, 0.006, 0.14, 8]} /></mesh>
          <mesh material={lampMat} position={[0, 0.15, 0]}><sphereGeometry args={[0.016, 12, 12]} /></mesh>
        </group>
      ))}

      <OrbitControls makeDefault maxPolarAngle={Math.PI * 0.49} minDistance={0.5} maxDistance={sizeKm * 3} />
    </>
  );
}

export default function TerrainScene(props: SceneProps) {
  const sizeKm = props.data.groundSizeM / 1000;
  useEffect(() => { props.onSatMissing?.(!props.data.satCanvas); }, [props.data, props.onSatMissing]);
  return (
    <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0, sizeKm * 0.3, sizeKm * 0.5], fov: 45, near: 0.02, far: sizeKm * 10 }} gl={{ antialias: true }}>
      <color attach="background" args={['#0b0f14']} />
      <fog attach="fog" args={['#0b0f14', sizeKm * 1.4, sizeKm * 3.2]} />
      <Terrain {...props} />
    </Canvas>
  );
}
