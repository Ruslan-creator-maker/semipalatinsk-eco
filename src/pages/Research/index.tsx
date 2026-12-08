import { BarChart3, BookOpen } from 'lucide-react';
import { ZONES } from '../../data/zones';
import { evidenceTypesForZone, findingsCount } from '../../data/scientific';
import { useAppStore } from '../../store/useAppStore';
import EvidenceBadge from '../../components/ui/EvidenceBadge';

export default function Research() {
  const { lang, focusZone, setSection, openEco, openSources } = useAppStore();
  const ru = lang === 'ru';
  return (
    <div className="h-full overflow-y-auto px-4 py-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-lg font-semibold">{ru ? 'Исследования по зонам' : 'Research by area'}</h1>
          <div className="flex gap-2">
            <button className="btn btn-primary" onClick={() => { setSection('map'); openEco(null); }}><BarChart3 size={14} /> {ru ? 'Региональный анализ' : 'Regional analysis'}</button>
            <button className="btn" onClick={() => openSources(null)}><BookOpen size={14} /> {ru ? 'Источники' : 'Sources'}</button>
          </div>
        </div>
        <ul className="space-y-2">
          {ZONES.map((z) => (
            <li key={z.id} className="panel flex flex-wrap items-center justify-between gap-3 p-3 text-xs">
              <div>
                <div className="font-medium">{z.name[lang]}</div>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  {evidenceTypesForZone(z.id).map((e) => <EvidenceBadge key={e} type={e} />)}
                  <span className="text-muted">{ru ? 'находок:' : 'findings:'} {findingsCount(z.id)}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="btn" onClick={() => { setSection('map'); focusZone(z.id); }}>{ru ? 'На карте' : 'On map'}</button>
                <button className="btn" onClick={() => { setSection('map'); openEco(z.id); }}>{ru ? 'Анализ' : 'Analysis'}</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
