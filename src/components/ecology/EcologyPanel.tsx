import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, X } from 'lucide-react';
import { useAppStore, type EcoTab } from '../../store/useAppStore';
import { ZONES } from '../../data/zones';
import { ErosionTab, QualityTab, RadiationTab, SoilTab, VegetationTab } from './tabs';

const TABS: { id: EcoTab; ru: string; en: string }[] = [
  { id: 'vegetation', ru: 'РАСТИТЕЛЬНОСТЬ', en: 'VEGETATION' },
  { id: 'soil', ru: 'ПОЧВЫ', en: 'SOIL' },
  { id: 'erosion', ru: 'ЭРОЗИЯ', en: 'EROSION' },
  { id: 'radiation', ru: 'РАДИАЦИЯ', en: 'RADIATION' },
  { id: 'quality', ru: 'ЭКОЛОГИЧЕСКОЕ КАЧЕСТВО', en: 'ECOLOGICAL QUALITY' },
];

export default function EcologyPanel() {
  const { ecoOpen, ecoZoneId, ecoTab, setEcoTab, setEcoZone, closeEco, lang, openSources } = useAppStore();
  const ru = lang === 'ru';
  return (
    <AnimatePresence>
      {ecoOpen && (
        <motion.div
          key="eco"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-40 flex items-end justify-center bg-ink-950/70 p-0 md:items-center md:p-4"
          onClick={closeEco}
        >
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="panel flex h-[92%] w-full max-w-4xl flex-col md:h-[90%]"
          >
            <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3">
              <div className="min-w-0 flex-1">
                <div className="label">{ru ? 'ЭКОЛОГИЧЕСКОЕ СОСТОЯНИЕ' : 'ECOLOGICAL CONDITION'}</div>
                <select
                  value={ecoZoneId ?? ''}
                  onChange={(e) => setEcoZone(e.target.value || null)}
                  className="mt-1 max-w-full rounded border border-line bg-ink-800 px-2 py-1 text-sm font-semibold"
                >
                  <option value="">{ru ? 'Регион (область исследования ~84 000 км²)' : 'Regional study area (~84,000 km²)'}</option>
                  {ZONES.map((z) => <option key={z.id} value={z.id}>{z.name[lang]}</option>)}
                </select>
              </div>
              <button className="btn" onClick={() => openSources(null)}><BookOpen size={13} /> {ru ? 'Источники' : 'Sources'}</button>
              <button className="text-muted hover:text-fg" onClick={closeEco} aria-label="Close"><X size={18} /></button>
            </div>

            <div className="flex gap-1 overflow-x-auto border-b border-line px-3">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setEcoTab(t.id)}
                  className={`whitespace-nowrap border-b-2 px-3 py-2 text-[11px] font-semibold tracking-wider transition-colors ${
                    ecoTab === t.id ? 'border-accent text-fg' : 'border-transparent text-muted hover:text-fg'
                  }`}
                >
                  {ru ? t.ru : t.en}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {ecoTab === 'vegetation' && <VegetationTab zoneId={ecoZoneId} />}
              {ecoTab === 'soil' && <SoilTab zoneId={ecoZoneId} />}
              {ecoTab === 'erosion' && <ErosionTab zoneId={ecoZoneId} />}
              {ecoTab === 'radiation' && <RadiationTab zoneId={ecoZoneId} />}
              {ecoTab === 'quality' && <QualityTab zoneId={ecoZoneId} />}
            </div>

            <div className="border-t border-line px-4 py-2 text-[10px] leading-relaxed text-amber">
              {ru
                ? 'Данные исследований не означают, что территория безопасна для доступа или сельского хозяйства. Восстановление растительности само по себе не делает радиоактивную территорию безопасной.'
                : 'Research data do not establish that an area is safe for human access or agriculture. Vegetation recovery alone does not make a radioactive area safe.'}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
