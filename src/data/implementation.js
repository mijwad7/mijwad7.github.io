export const departments = [
  {
    name: 'Sales', stage: 'Workflow design and testing', title: 'From an announcement to a sales brief',
    task: 'A single project can involve a developer, an operator, a consultant and multiple contractors. Even when the project is relevant, contacting the wrong organization wastes the research.',
    work: 'I designed the lead research workflow around those relationships. It brings the project evidence, company roles and potential contacts together in ClickUp. The reviewer can trace a claim back to its source and decide whether to pass it to a regional sales team.',
  },
  {
    name: 'Finance', stage: 'Handoff test', title: 'What does “ready to invoice” mean?',
    task: 'A project update in ClickUp needs to reach the person responsible for billing. A message with too little context sends finance back to the project team to find the right record.',
    work: 'I tested a ClickUp notification for the invoice handoff with a clearly marked sample project. The test stops at the notification. Finance retains control over the actual invoice, and I’m exploring where a Zoho Books lookup could help with verification.',
  },
  {
    name: 'Operations', stage: 'Intake design', title: 'A shorter route for a simple enquiry',
    task: 'Some visitors already have a project brief. Others just want to ask a question. Making both groups complete a full project planner puts unnecessary steps in front of the second group.',
    work: 'I prepared a shorter enquiry form and mapped how submissions could become ClickUp tasks. The intended handoff keeps the original message and contact details together so a team member can follow up without copying them between inboxes.',
  },
  {
    name: 'Design', stage: 'Feasibility research', title: 'AI assistance inside design software',
    task: 'For designers working in AutoCAD or Adobe applications, switching tools can interrupt a task. An internal add-in could bring assistance closer to the drawing or document.',
    work: 'I’m investigating how employees would sign in, which subscription or API arrangement would support an internal Windows add-in, and how usage would be managed. These questions affect both the cost of a pilot and what the team could realistically maintain.',
  },
  {
    name: 'People operations', stage: 'Integration research', title: 'Connecting attendance reports to team workflows',
    task: 'Attendance records live in a dedicated HR system. Before planning a connection to ClickUp, I needed to establish which reporting options the provider supported.',
    work: 'I approached the vendor about API access and available reports. My starting point for the integration is the decision a team needs to make and the smallest amount of information required to support it.',
  },
];

export const stages = [
  ['Discovery', 'Is this project relevant?', 'A trade publication announces a waterfront resort with a family recreation area. The agent captures the announcement, its date and the stated scope. A recreation area is a reason to investigate. The article gives no evidence that a supplier has been selected.', 'Project identified. Procurement status unknown.'],
  ['Verification', 'Which claims can we support?', 'A developer announcement confirms the location and project name. A second article gives a different opening date. The brief keeps both references and flags the conflict. The date stays out of any proposed introduction.', 'Location confirmed. Opening date disputed.'],
  ['Contacts', 'Who has a role in the project?', 'A company directory identifies a development director. Their job title alone cannot establish responsibility for this resort. The agent records a possible match and leaves the decision-maker field open until there is a project-specific source.', 'Possible contact. Assignment unverified.'],
  ['Review', 'What should the salesperson see?', 'The reviewer sees a concise summary, the organizations involved, links to the evidence and two open questions. They can request more research or approve the opportunity for handoff. The record stays under review while ownership is uncertain.', 'Follow-up needed before handoff.'],
  ['Outreach', 'What belongs in the first email?', 'Suppose the reviewer later confirms the right contact. The assistant can now draft an introduction about the planned recreation area and ask who coordinates equipment proposals. It leaves out the disputed date and presents the draft for approval.', 'Draft prepared. Nothing sent.'],
];

export const approach = [
  ['Follow a real task', 'I start with a recent example and ask the person doing the work to walk through it. I look for the moment they switch tabs, retype something, ask a colleague for context or pause because the record is incomplete. Those moments tell me what a useful tool would need to change.'],
  ['Choose the smallest useful intervention', 'If a status change should always trigger the same notification, I use a rule. If the job involves reading several descriptions of the same construction project, an AI model can help compare them. I weigh the effort of checking the result against the work the tool would save.'],
  ['Test the difficult cases', 'For research, I look at contradictory reports and people with similar names. For integrations, I check what happens when a linked record is unavailable. A useful failure tells the user exactly what is missing and leaves them a way to continue.'],
  ['Make the workflow usable by someone else', 'I document the starting record, the expected result and the decision that belongs to the reviewer. Shared instructions let me improve the process in one place. I look at what people still have to correct before deciding what to automate next.'],
];

export const research = [
  ['Can a connected assistant read the records it needs?', 'While setting up a sales assistant, I encountered a gap between being able to open a list directly and being able to use it from an agent. I checked the account, the workspace connection and the records available in each context. A useful test is to ask for one known record and then follow its links. A successful sign-in only answers the first question.'],
  ['Where should a WhatsApp workflow start?', 'I compared integration options for bringing messages into a business workflow. The first design question is what the team wants to do with a message. Preparing a suggested reply, creating a follow-up task and sending a customer response each call for different permissions and review steps.'],
  ['How should a design add-in be paid for?', 'An employee may already have an AI subscription, but an internal add-in has its own access requirements. I’m checking the supported sign-in route and how usage is billed before choosing between individual access and an application managed by the company. The answer changes how a pilot would be budgeted.'],
  ['How can AI search describe a business accurately?', 'I’ve been exploring how potential customers might encounter a company through AI search. I start with a concrete question a buyer could ask, then check whether the company’s own pages clearly describe the service, location and completed work that would support an accurate answer.'],
];
