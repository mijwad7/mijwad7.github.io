import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useMode } from '../context/ModeContext';

const items = [
  ['current-focus','Focus'], ['journey','Journey'], ['experience','Experience'],
  ['ai-work','AI work'], ['production','Engineering'], ['projects','Projects'],
  ['stack','Stack'], ['research','Research'], ['contact','Contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { mode, toggleMode } = useMode();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border-mid bg-surface/95 backdrop-blur-md" onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
        <a href="#hero" className="font-mono text-xl font-semibold tracking-tight" onClick={() => setOpen(false)}>mijwad<span className="text-accent-cyan">_</span></a>
        <nav id="navigation" className={(open ? 'flex' : 'hidden') + ' absolute inset-x-0 top-16 max-h-[80dvh] flex-col overflow-auto bg-surface px-5 pb-4 lg:static lg:flex lg:flex-row lg:gap-4 lg:bg-transparent lg:p-0 xl:gap-6'}>
          {items.filter(([id]) => mode === 'story' || id !== 'journey').map(([id, title]) =>
            <a key={id} className="py-3 text-sm text-slate-300 hover:text-accent-cyan" href={'#' + id} onClick={() => setOpen(false)}>{title}</a>
          )}
        </nav>
        <div className="ml-auto flex rounded-lg border border-border-mid bg-surface-1 p-1 lg:ml-0">
          {['story','resume'].map(key => <button key={key} aria-pressed={mode === key} className="rounded px-2.5 py-1.5 text-xs text-slate-300 aria-pressed:bg-[#29333e] aria-pressed:text-white" onClick={() => {
            if (key !== mode) { toggleMode(); setOpen(false); window.scrollTo({top:0, behavior:'instant'}); }
          }}>{key === 'story' ? 'Story' : 'Résumé'}</button>)}
        </div>
        <button className="lg:hidden" aria-controls="navigation" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}
