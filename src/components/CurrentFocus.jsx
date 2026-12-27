import SectionHeader from './SectionHeader';

const topics = [
  ['Sales research and verification', 'A project announcement can tell us where a development is planned. It rarely tells us who is buying equipment. I separate those questions and keep a source beside each claim so a salesperson can check the reasoning.'],
  ['Connecting business applications', 'I work with ClickUp records, contact research and AI assistants. A connection can appear healthy even when the assistant cannot read a linked record. I check access from the perspective of the person who will run the workflow.'],
  ['Helping people use AI consistently', 'I turn repeated instructions into shared guides. For outreach, that means defining the records to read, the evidence to include, and the point at which the assistant should stop and ask for missing information.'],
  ['Testing handoffs between teams', 'An invoice notification and an instruction to issue an invoice carry very different consequences. In testing, I separate the notification from the accounting action so finance can verify the underlying project first.'],
];

export default function CurrentFocus() {
  return (
    <section id="current-focus" className="chapter">
      <SectionHeader label="Current focus" title="What I’m working on" />
      <div className="grid gap-10 md:grid-cols-2">
        <div className="prose-copy">
          <p>At PremierQ, a project can start with a few lines in a news article. Sales needs to know what’s being built, which companies are involved and whether there’s a useful reason to get in touch. Each answer may live in a different place.</p>
          <p>That’s where my work starts. I follow a task through the people, documents and systems involved, then decide which steps to automate. For the sales team, I’ve been building a way to bring project research, contact details and supporting sources into one reviewable record.</p>
          <p>My earlier work connecting booking platforms and CRMs taught me to look closely at what crosses a system boundary. With AI there’s another question to answer. How does the person reading a confident summary know which parts they can trust?</p>
        </div>
        <div>{topics.map(([title, text], index) => (
          <details className="focus-item" key={title} open={index === 0}>
            <summary>{title}</summary><p>{text}</p>
          </details>
        ))}</div>
      </div>
    </section>
  );
}
