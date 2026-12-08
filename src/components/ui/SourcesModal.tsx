import { ExternalLink, X } from 'lucide-react';
import { SOURCES } from '../../data/sources';
import { useAppStore } from '../../store/useAppStore';

export default function SourcesModal() {
  const { sourcesOpen, sourcesFilter, sourcesFocus, closeSources, openSources, lang } = useAppStore();
  if (!sourcesOpen) return null;
  const ru = lang === 'ru';
  const list = sourcesFilter ? SOURCES.filter((s) => sourcesFilter.includes(s.id)) : SOURCES;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/75 p-3" onClick={closeSources}>
      <div className="panel flex max-h-[88vh] w-full max-w-2xl flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="label">{ru ? 'ИСТОЧНИКИ' : 'SOURCES'}</div>
          <div className="flex items-center gap-3">
            {sourcesFilter && <button className="text-[11px] text-accent hover:underline" onClick={() => openSources(null, sourcesFocus)}>{ru ? 'Показать все' : 'Show all'}</button>}
            <button className="text-muted hover:text-fg" onClick={closeSources} aria-label="Close"><X size={16} /></button>
          </div>
        </div>
        <ul className="flex-1 space-y-2 overflow-y-auto p-3 text-xs">
          {list.map((s) => (
            <li key={s.id} className={`rounded border p-3 ${s.id === sourcesFocus ? 'border-accent/60 bg-accent/10' : 'border-line bg-ink-800/50'}`}>
              <div className="font-medium leading-snug">{s.title}</div>
              <div className="mt-1 text-muted">{[s.authors, s.year, s.publisher].filter(Boolean).join(' · ')}</div>
              {s.doi && <div className="mt-0.5 font-mono text-[11px] text-muted">DOI: {s.doi}</div>}
              <div className="mt-2 flex flex-wrap gap-2">
                <a className="btn" href={s.url} target="_blank" rel="noreferrer">{ru ? 'Открыть источник' : 'Open source'} <ExternalLink size={11} /></a>
                {s.extraUrls?.map((u) => <a key={u.url} className="btn" href={u.url} target="_blank" rel="noreferrer">{u.label} <ExternalLink size={11} /></a>)}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
