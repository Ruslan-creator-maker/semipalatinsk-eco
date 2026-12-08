import { BookOpen, Presentation, Radiation } from 'lucide-react';
import { useAppStore, type Section } from '../../store/useAppStore';
import { useT } from '../../i18n';

const SECTIONS: Section[] = ['map', 'research', 'restoration', 'about'];

export default function TopNav() {
  const t = useT();
  const { section, setSection, lang, setLang, setPresentation, openSources } = useAppStore();
  return (
    <header className="flex h-12 shrink-0 items-center gap-3 border-b border-line bg-ink-950 px-3">
      <div className="flex min-w-0 items-center gap-2">
        <Radiation size={18} className="shrink-0 text-amber" />
        <div className="min-w-0 leading-tight">
          <div className="truncate text-xs font-semibold tracking-widest">SEMIPALATINSK</div>
          <div className="hidden truncate text-[10px] text-muted md:block">{t('app.subtitle')}</div>
        </div>
      </div>
      <nav className="ml-2 flex flex-1 items-center gap-1 overflow-x-auto">
        {SECTIONS.map((s) => (
          <button
            key={s}
            onClick={() => setSection(s)}
            className={`whitespace-nowrap rounded px-2.5 py-1.5 text-[11px] font-semibold tracking-wider transition-colors ${
              section === s ? 'bg-ink-700 text-fg' : 'text-muted hover:text-fg'
            }`}
          >
            {t(`nav.${s}`)}
          </button>
        ))}
      </nav>
      <button className="btn" onClick={() => openSources(null)}>
        <BookOpen size={14} /> <span className="hidden sm:inline">{lang === 'ru' ? 'Источники' : 'Sources'}</span>
      </button>
      <button
        className="btn hidden md:inline-flex"
        onClick={() => { setSection('map'); setPresentation(true); }}
        title={t('nav.present')}
      >
        <Presentation size={14} /> {t('nav.present')}
      </button>
      <div className="flex overflow-hidden rounded border border-line text-[11px] font-semibold">
        {(['ru', 'en'] as const).map((l) => (
          <button key={l} onClick={() => setLang(l)} className={`px-2 py-1 ${lang === l ? 'bg-ink-700 text-fg' : 'text-muted hover:text-fg'}`}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  );
}
