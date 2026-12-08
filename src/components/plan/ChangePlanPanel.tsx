import { AnimatePresence, motion } from 'framer-motion';
import { Box, X } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { zoneById } from '../../data/zones';
import ZonePlanContent from './ZonePlanContent';

export default function ChangePlanPanel() {
  const { planZoneId, closePlan, open3D, lang } = useAppStore();
  const ru = lang === 'ru';
  const zone = zoneById(planZoneId);
  return (
    <AnimatePresence>
      {zone && (
        <motion.div key="plan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-40 flex items-end justify-center bg-ink-950/70 md:items-center md:p-4" onClick={closePlan}>
          <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ duration: 0.2 }} onClick={(e) => e.stopPropagation()} className="panel flex h-[90%] w-full max-w-2xl flex-col">
            <div className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
              <div>
                <div className="label">{ru ? 'ПЛАН ИЗМЕНЕНИЙ' : 'CHANGE PLAN'}</div>
                <div className="text-base font-semibold">{zone.name[lang]}</div>
              </div>
              <button className="text-muted hover:text-fg" onClick={closePlan} aria-label="Close"><X size={18} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4"><ZonePlanContent zoneId={zone.id} /></div>
            <div className="border-t border-line p-3">
              <button className="btn btn-primary w-full py-2" onClick={() => { closePlan(); open3D(zone.id, null); }}>
                <Box size={14} /> {ru ? 'Посмотреть ДО / ПОСЛЕ в 3D' : 'See BEFORE / AFTER in 3D'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
