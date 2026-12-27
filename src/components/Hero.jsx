import { useState } from 'react';
import { ArrowDown, CornerDownLeft, Code2, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { links } from '../data/links';
import { useMode } from '../context/ModeContext';

const destinations = {
  journey: 'journey', work: 'ai-work', projects: 'projects', stack: 'stack',
  experience: 'experience', contact: 'contact', research: 'research',
};
const bio = 'Muhammed Mijwad, AI Implementation Strategist at PremierQ in Bahrain.';
const answers = {
  now: 'Tracing a sales lead from the first project announcement to a verified brief the team can review.',
  about: bio, whoami: bio,
  help: 'Try now, about, whoami, clear, ' + Object.keys(destinations).join(', ') + '.',
};

function Landscape() {
  return (
    <svg viewBox="0 0 1000 322" aria-hidden="true" className="w-full text-accent-cyan">
      <defs>
        <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="16" cy="16" r="1.6" fill="currentColor" opacity=".3" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dots)" />
      {Array.from({ length: 34 }, (_, line) => {
        const t = line / 33;
        const points = Array.from({ length: 201 }, (_, i) => {
          const u = i / 200;
          const peak = (m, w) => Math.exp(-(((u - m) / w) ** 2));
          const height = 131 * peak(.65 - t * .22, .115) + 67 * peak(.8 + t * .1, .09) + 70 * peak(.25 + t * .07, .13);
          const y = 186 + 104 * t - (1 - t * .78) * height + Math.sin(17*u + t*9)*17 + Math.sin(31*u - t*4)*7 + Math.sin(53*u + t*5)*3;
          return [i * 5, y.toFixed(1)].join(',');
        });
        return <polyline key={line} points={points.join(' ')} fill="none" stroke="currentColor" strokeWidth="1.9" opacity={.19 + .73 * Math.sin(Math.PI * (t + .03))} />;
      })}
    </svg>
  );
}

const landscape = <Landscape />;

function InteractiveTerminal() {
  const [entry, setEntry] = useState({ command: 'now', output: answers.now });
  function run(value) {
    const command = value.trim().toLowerCase().replace(/^\//, '') || 'help';
    const target = Object.hasOwn(destinations, command) && document.getElementById(destinations[command]);
    if (target) {
      target.scrollIntoView();
      setEntry({ command, output: target.querySelector('h2')?.textContent });
    } else if (command === 'clear') {
      setEntry(null);
    } else {
      setEntry({ command, output: Object.hasOwn(answers, command) ? answers[command] : 'Unknown command. Type help for the list.' });
    }
  }
  return (
    <div className="overflow-hidden rounded-xl border border-[#303943] bg-[#0e131a] font-mono text-sm">
      <div className="flex items-center gap-1.5 bg-[#171d25] px-4 py-3 text-xs text-slate-300">
        <i className="size-2.5 rounded-full bg-[#e98478]" /><i className="size-2.5 rounded-full bg-[#eac16e]" /><i className="size-2.5 rounded-full bg-[#68c994]" />
        <span className="mx-auto pr-10">mijwad@portfolio ~</span>
      </div>
      {landscape}
      <div className="px-[6%] pb-4 pt-2">
        <div aria-live="polite" className="min-h-20 break-words">
          {entry && <><span className="text-accent-cyan">❯ </span>{entry.command}<p className="mt-1 leading-relaxed text-slate-300">{entry.output}</p></>}
        </div>
        <form className="mt-3 flex items-center gap-3" onSubmit={event => {
          event.preventDefault();
          run(event.currentTarget.elements.command.value);
          event.currentTarget.reset();
        }}>
          <span className="text-accent-cyan">❯</span>
          <input name="command" maxLength={48} aria-label="Portfolio command" className="min-w-0 flex-1 bg-transparent text-base md:text-sm" autoComplete="off" placeholder="Type help or try a command" />
          <button aria-label="Run command" className="p-2 hover:text-accent-cyan"><CornerDownLeft size={16} /></button>
        </form>
      </div>
      <div className="flex flex-wrap justify-between gap-x-2 border-t border-border-mid px-[6%] text-xs text-slate-300 sm:text-sm">
        {['about', 'work', 'stack', 'contact'].map(cmd => <button key={cmd} onClick={() => run(cmd)} className="py-4 hover:text-accent-cyan"><span className="text-accent-cyan">/</span>{cmd}</button>)}
      </div>
    </div>
  );
}

export default function Hero() {
  const story = useMode().mode === 'story';
  return (
    <section id="hero" className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 lg:pb-24 lg:pt-36">
      <div className={story ? 'grid items-center gap-12 md:grid-cols-2 lg:gap-16' : 'max-w-4xl mx-auto'}>
        <div>
          <p className="flex items-center gap-3 font-mono text-sm text-slate-300"><span className="size-2 rounded-full bg-accent-cyan" />PremierQ &nbsp;/&nbsp; Bahrain</p>
          <h1 className={'my-5 font-bold leading-[.99] tracking-[-.07em] ' + (story ? 'text-[clamp(2.75rem,7vw,5.75rem)]' : 'text-4xl')}>Muhammed {story && <br />}Mijwad<span className="text-accent-cyan">.</span></h1>
          <p className="mb-4 text-xl font-medium tracking-tight text-accent-cyan lg:text-2xl">Applied AI Engineer</p>
          <p className="max-w-2xl text-base leading-relaxed text-slate-300 lg:text-lg">I build AI agents and connect the software teams use every day. At PremierQ, that means following work across departments, from the moment sales spots a possible project to the point where finance needs a handoff.</p>
          {story && <p className="mt-3 max-w-xl leading-relaxed text-slate-300">My background is in backend engineering. I use it to decide which steps need an AI model, which belong in code, and where someone needs to check the evidence before acting.</p>}
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn-primary" href="#ai-work">View AI work <ArrowDown size={16} /></a>
            <a className="btn-secondary" href={story ? '#journey' : '#experience'}>{story ? 'My journey' : 'Experience'}</a>
          </div>
          <div className="profile-links">
            <a href={links.github}><FaGithub /> GitHub</a><a href={links.linkedin}><FaLinkedin /> LinkedIn</a>
            <a href={links.leetcode}><Code2 size={16} /> LeetCode</a><a href={links.resume}><Download size={15} /> CV</a>
          </div>
        </div>
        {story && <InteractiveTerminal />}
      </div>
    </section>
  );
}
