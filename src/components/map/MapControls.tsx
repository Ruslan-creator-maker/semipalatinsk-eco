import { useState } from 'react';
import type { Map as MLMap } from 'maplibre-gl';
import { Box, Home, Layers, List, Maximize, Minus, Plus, Square } from 'lucide-react';
import { useAppStore, type BaseMap, type LayerState } from '../../store/useAppStore';
import { useT } from '../../i18n';
import Legend from './Legend';
import { INITIAL_VIEW } from '../../modules/geospatial/style';

const BASES: BaseMap[] = ['satellite', 'terrain', 'streets'];
const LAYER_KEYS: (keyof LayerState)[] = ['boundary', 'zones', 'hillshade'];

function IconBtn({ title, onClick, active, children }: { title: string; onClick: () => void; active?: boolean; children: React.ReactNode }) {
  return (
    <button
      title={title}
      aria-label={title}
      onClick={onClick}
      className={`flex h-9 w-9 items-center justify-center border-b border-line last:border-b-0 transition-colors ${
        active ? 'bg-accent/20 text-accent' : 'text-fg hover:bg-ink-700'
      }`}
    >
      {children}
    </button>
  );
}

export default function MapControls({ map }: { map: MLMap | null }) {
  const t = useT();
  const { baseMap, setBaseMap, layers, toggleLayer, is3D, set3D, clearZone } = useAppStore();
  const [panel, setPanel] = useState<'layers' | 'legend' | null>(null);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.();
  };

  const reset = () => {
    clearZone();
    set3D(false);
    map?.flyTo({ center: INITIAL_VIEW.center, zoom: INITIAL_VIEW.zoom, pitch: 0, bearing: 0, duration: 1500 });
  };

  return (
    <div className="relative">
      <div className="panel flex flex-col overflow-hidden">
        <IconBtn title={t('map.zoomIn')} onClick={() => map?.zoomIn()}><Plus size={16} /></IconBtn>
        <IconBtn title={t('map.zoomOut')} onClick={() => map?.zoomOut()}><Minus size={16} /></IconBtn>
        <IconBtn title={t('map.reset')} onClick={reset}><Home size={16} /></IconBtn>
        <IconBtn title={t('map.fullscreen')} onClick={toggleFullscreen}><Maximize size={16} /></IconBtn>
        <IconBtn title={t('map.layers')} active={panel === 'layers'} onClick={() => setPanel(panel === 'layers' ? null : 'layers')}><Layers size={16} /></IconBtn>
        <IconBtn title={is3D ? t('map.mode2d') : t('map.mode3d')} active={is3D} onClick={() => set3D(!is3D)}>
          {is3D ? <Square size={16} /> : <Box size={16} />}
        </IconBtn>
        <IconBtn title={t('map.legend')} active={panel === 'legend'} onClick={() => setPanel(panel === 'legend' ? null : 'legend')}><List size={16} /></IconBtn>
      </div>

      {panel === 'layers' && (
        <div className="panel absolute right-full top-0 mr-2 w-60 space-y-3 p-3 text-xs">
          <div>
            <div className="label mb-1.5">{t('map.layers')}</div>
            <div className="flex overflow-hidden rounded border border-line">
              {BASES.map((b) => (
                <button key={b} onClick={() => setBaseMap(b)} className={`flex-1 px-2 py-1.5 text-[11px] ${baseMap === b ? 'bg-accent/20 text-accent' : 'hover:bg-ink-700'}`}>
                  {t(`base.${b}`)}
                </button>
              ))}
            </div>
          </div>
          <ul className="space-y-1.5">
            {LAYER_KEYS.map((k) => (
              <li key={k}>
                <label className="flex cursor-pointer items-center gap-2">
                  <input type="checkbox" checked={layers[k]} onChange={() => toggleLayer(k)} className="accent-[#5b8db8]" />
                  {t(`layer.${k}`)}
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
      {panel === 'legend' && <Legend />}
    </div>
  );
}
