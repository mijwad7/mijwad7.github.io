import { useState } from 'react';
import { approach, departments, research, stages } from '../data/implementation';
import SectionHeader from './SectionHeader';

function Departments() {
  const [selected, select] = useState(0);
  const department = departments[selected];
  return (
    <section id="premierq" className="chapter">
      <SectionHeader label="AI at PremierQ" title="Where each team needs a different solution"
        subtitle="I work across a business that handles design, supply and construction. The right solution depends on who owns the next decision and what they need to know." />
      <div className="selection" role="group" aria-label="Department">
        {departments.map(({name}, i) => <button key={name} aria-pressed={i === selected} onClick={() => select(i)}>{name}</button>)}
      </div>
      <article className="glass-card p-6 sm:p-9" aria-live="polite">
        <p className="font-mono text-sm text-accent-cyan">{department.stage}</p>
        <h3 className="mb-5 mt-2 text-2xl font-semibold tracking-tight">{department.title}</h3>
        <div className="prose-copy grid gap-6 md:grid-cols-2"><p>{department.task}</p><p>{department.work}</p></div>
      </article>
    </section>
  );
}

function SalesAgent() {
  const [step, choose] = useState(0);
  const [, question, example, outcome] = stages[step];
  return (
    <section id="ai-work" className="chapter">
      <SectionHeader label="AI agents & automation" title="Building a sales research agent for PremierQ"
        subtitle="A new development makes the news. Is the project relevant to us? Who is involved? And what can we say in an introduction without making assumptions?" />
      <div className="grid gap-8 md:grid-cols-2 prose-copy">
        <div><h3>The research problem</h3><p>The first article often names the developer and leaves out the people responsible for individual packages. A contact database can tell us where someone works, but it can’t establish their involvement in a particular project. Combining those two sources without checking the connection can produce a very convincing mistake.</p></div>
        <div><h3>What I designed</h3><p>I developed a research and review process around a ChatGPT agent, ClickUp opportunities and contact research in Apollo. I keep the source for each claim alongside the project record. A salesperson can inspect the evidence, challenge a proposed contact and request more research before accepting a handoff.</p></div>
      </div>
      <div className="glass-card my-10 p-5 sm:p-9">
        <p className="font-mono text-sm text-accent-cyan">Walkthrough / Fictional resort project</p>
        <div className="selection stages" role="group" aria-label="Research stage">
          {stages.map(([name], i) => <button key={name} aria-pressed={step === i} onClick={() => choose(i)}>0{i+1} &nbsp;{name}</button>)}
        </div>
        <div aria-live="polite" className="prose-copy max-w-3xl">
          <h3>{question}</h3><p>{example}</p><p className="font-medium text-white">{outcome}</p>
        </div>
        <button className="btn-secondary mt-6" onClick={() => choose((step + 1) % stages.length)}>{step === stages.length - 1 ? 'Restart walkthrough' : 'Next step · ' + stages[step + 1][0]}</button>
      </div>
      <div className="prose-copy max-w-3xl">
        <h3>Turning verified research into an introduction</h3>
        <p>I wrote a shared outreach playbook so the team can start from an opportunity in ClickUp. The assistant reads the linked project and contact records, identifies a relevant part of PremierQ’s work and returns a draft with the evidence behind it. When a record is inaccessible, the instructions ask the user to supply it.</p>
        <p>The distinction between drafting and sending matters. The playbook separates the two, with explicit review before a batch can go out. The salesperson can change the message, ask for another source or decide the timing is wrong.</p>
      </div>
    </section>
  );
}

export function Implementation() {
  return (
    <>
      <Departments />
      <SalesAgent />
      <section id="impact" className="chapter">
        <SectionHeader label="Business impact" title="What changes for the person reviewing a lead?" />
        <div className="prose-copy grid gap-8 md:grid-cols-3">
          <div><h3>Manual research</h3><p>A salesperson starts with a link and works backwards through announcements, company profiles and contact searches. When another person takes over, they may have to repeat the same searches to understand why a name made the shortlist.</p></div>
          <div><h3>The review workflow</h3><p>The brief puts the reason for pursuing the project next to its sources and unresolved questions. The next person can focus on the disputed detail, such as who owns the recreation package, and decide whether to move forward.</p></div>
          <div><h3>How I’d evaluate it</h3><p>I’d compare the time spent per accepted opportunity, the share of briefs returned for corrections and the claims reviewers have to remove from drafts. Faster research only helps if the team can trust the handoff.</p></div>
        </div>
      </section>
      <section id="approach" className="chapter">
        <SectionHeader label="My approach" title="How I decide what to automate" />
        {approach.map(([title, text], i) => <div key={title} className="prose-copy grid gap-3 border-t border-border-mid py-6 md:grid-cols-[50px_1fr_2fr]">
          <span className="font-mono text-accent-cyan">0{i+1}</span><h3>{title}</h3><p>{text}</p>
        </div>)}
      </section>
    </>
  );
}

export function Research() {
  return (
    <section id="research" className="chapter">
      <SectionHeader label="Research & experiments" title="Questions from my work at PremierQ" />
      {research.map(([title, text], index) => <details className="focus-item" key={title} open={index === 0}><summary>{title}</summary><p>{text}</p></details>)}
    </section>
  );
}
