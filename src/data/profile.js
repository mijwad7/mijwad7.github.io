export const specialties = [
  [
    'AI agents',
    'I build agents that retrieve context from enterprise data, call tools and carry out multi-step tasks. I design how they verify sources, structure their outputs and decide when to ask for human approval.',
    'LLMs · RAG · MCP · Tool calling',
  ],
  [
    'Workflow automation',
    'I connect business systems through APIs, webhooks and asynchronous jobs. My workflows use AI to interpret unstructured data and explicit business rules to validate results, route approvals and trigger actions.',
    'Python · n8n · Make.com · Zapier',
  ],
  [
    'Custom software',
    'I build internal tools and customer-facing applications around the way a business operates. My work spans database design, backend services and the interfaces people use to review data and manage operations.',
    'Django · FastAPI · PostgreSQL · React',
  ],
]

export const jobs = [
  {
    company: 'PremierQ', title: 'AI Implementation Strategist', date: 'Oct 2026 — Present', location: 'Bahrain',
    summary: 'I work with department leads to decide where AI can save time or improve decisions. I assess feasibility, security and cost, then build the integrations and document how teams can use them.',
    work: [
      ['AI agent development', 'Built research agents that cross-check multiple sources, enrich records and flag findings for human review.'],
      ['Enterprise AI integration', 'Developed connectors that let AI assistants retrieve current business data and perform tasks across applications.'],
      ['Intelligent workflow automation', 'Combined model outputs with rules and API calls to automate routine processing while keeping approval decisions with the team.'],
      ['Internal software development', 'Built custom applications to handle operational requirements that existing SaaS platforms couldn’t support.'],
    ],
  },
  {
    company: 'SaasyWay', title: 'Backend Developer', date: 'Aug 2025 — Oct 2026', location: 'Remote',
    summary: 'I developed and maintained Python services, REST APIs and database models for customer-facing applications. I also investigated production failures and kept data in sync across business platforms.',
    work: [
      ['Backend architecture', 'Designed booking and service management systems that matched staff availability to customer schedules and allocated resources across services.'],
      ['Business process automation', 'Built event-driven CRM integrations for customer onboarding, quotations, scheduling and operational reports.'],
      ['AI-powered document processing', 'Combined multimodal AI and OCR to read handwritten entries, validate required fields and report inconsistencies.'],
    ],
  },
  {
    company: 'Amaanah Designs', title: 'Full Stack Web Developer', date: 'Aug 2024 — Mar 2026', location: 'Remote · Part-time',
    summary: 'I built client applications with Django, React and PostgreSQL, working across responsive interfaces, database design, authentication and third-party APIs. I also deployed releases and resolved production issues.',
  },
]

export const skills = [
  ['AI & generative AI', 'OpenAI API, Gemini, LLMs, AI agents, MCP, RAG, prompt and context engineering, OCR, multimodal AI, semantic evaluation'],
  ['Implementation & automation', 'Business process analysis, workflow orchestration, AI solution design, process optimization, AI adoption, human-in-the-loop systems'],
  ['Languages & frameworks', 'Python, JavaScript, SQL, Django, Django REST Framework, FastAPI, Flask, React'],
  ['APIs & integrations', 'REST APIs, webhooks, OAuth 2.0, JWT, WebSockets, CRM integrations, third-party APIs'],
  ['Databases & infrastructure', 'PostgreSQL, MongoDB, Redis, AWS EC2, AWS RDS, Google Cloud, NGINX, Gunicorn'],
  ['Platforms & tools', 'n8n, Zapier, Make.com, ChatGPT Business, Claude, Codex, ClickUp, Git, GitHub, Postman'],
]
