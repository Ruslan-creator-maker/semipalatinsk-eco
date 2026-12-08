import { BookOpen } from 'lucide-react';
import { sourceById } from '../../data/sources';
import { useAppStore } from '../../store/useAppStore';

/** Ссылка на источник в карточке: открывает окно «Источники», внешних ссылок в карточках нет. */
export function SourceLink({ id }: { id: string }) {
  const openSources = useAppStore((s) => s.openSources);
  const s = sourceById(id);
  if (!s) return null;
  return (
    <button className="btn !px-2 !py-1 !text-[11px]" onClick={() => openSources(null, id)} title={s.title}>
      <BookOpen size={11} /> {s.short ?? s.title}
    </button>
  );
}

export function SourceLinks({ ids }: { ids: string[] }) {
  if (ids.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {ids.map((id) => <SourceLink key={id} id={id} />)}
    </div>
  );
}

/** Пояснение для источников, значения из которых переданы командой и не сверялись при интеграции. */
export function VerificationNote({ ids, lang }: { ids: string[]; lang: 'ru' | 'en' }) {
  const unchecked = ids.map(sourceById).filter((s) => s && s.verification === 'provided-by-team');
  if (unchecked.length === 0) return null;
  return (
    <p className="text-[10px] text-muted">
      {lang === 'ru'
        ? 'Значения внесены по данным команды проекта. Сверьте с оригинальной публикацией перед защитой.'
        : 'Values entered from project team data. Check against the original publication before presenting.'}
    </p>
  );
}
