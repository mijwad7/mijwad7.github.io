import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, ArrowUp, Download, Menu, X, Plus, Globe, ArrowRight } from 'lucide-react'
import { certifications, educationItems } from './data/education'
import Expertise from './components/Expertise'
import { Pages, Tide } from './components/MotionStudies'
import { jobs, skills } from './data/profile'
import { links } from './data/links'

function Mark() {
  return <svg width="37" height="37" viewBox="-20 -20 40 40" aria-hidden="true">
    {Array.from({length:16}, (_,i) =>
      <path key={i} transform={'rotate('+i*22.5+')'} d="M0 5V19" stroke="currentColor" strokeWidth="3.7"/>)}
  </svg>
}

function Socials({ includeLeetCode = false }) {
  return <div className="socials">
    <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight/></a>
    <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight/></a>
    {includeLeetCode && <a href={links.leetcode} target="_blank" rel="noopener noreferrer">LeetCode <ArrowUpRight/></a>}
  </div>
}

function BahrainTime() {
  const [now,setNow] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(()=>setNow(new Date()),10000)
    return ()=>clearInterval(timer)
  },[])
  return <div className="place"><Globe/>Bahrain <time>{now.toLocaleTimeString('en-US',{
    timeZone:'Asia/Bahrain',hour:'2-digit',minute:'2-digit'
  })}</time></div>
}

function Nav() {
  const [open,setOpen] = useState(false)
  return <header onKeyDown={e=>{if(e.key==='Escape') setOpen(false)}}>
    <div className="wrap bar">
      <a className="wordmark" href="#top" aria-label="Muhammed Mijwad, home" onClick={()=>setOpen(false)}>
        <Mark/>mijwad
      </a>
      <nav className={open?'open':''}>
        {['Expertise','Experience','Skills','Education'].map(name=>
          <a key={name} onClick={()=>setOpen(false)} href={'#'+name.toLowerCase()}>{name}</a>)}
      </nav>
      <a className="resume" href={links.resume} download="Muhammed-Mijwad-Resume.pdf">Résumé <Download size={16}/></a>
      <button className="menu" aria-expanded={open} aria-label="Navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>
}

function Intro() {
  return <section className="hero">
    <div className="wrap">
      <div className="intro">
        <div className="byline">Muhammed Mijwad</div>
        <h1>Applied AI<br/><em>Engineer<span>.</span></em></h1>
        <p>I’m a software engineer with roots in backend development. These days, I build AI agents, automate workflows, and connect the systems businesses run on.</p>
        <p>I’m currently an AI Implementation Strategist at <strong>PremierQ</strong>.</p>
        <div className="actions">
          <a className="primary" href="#contact">Get in touch <ArrowUpRight size={19}/></a>
          <a href="#experience">Experience <ArrowDown size={16}/></a>
        </div>
      </div>
      <div className="meta"><BahrainTime/><Socials/></div>
    </div>
  </section>
}

function Ridge({current}) {
  return <svg className="ridge" style={{'--sun-x':(105+current*110)+'px','--sun-y':[74,47,84][current]+'px'}} viewBox="0 0 440 165" aria-hidden="true">
    <circle cx="0" cy="0" r="39" fill="var(--accent)"/>
    {Array.from({length:22},(_,i)=>{
      const y = i*4
      return <path key={i} pathLength="1" stroke="var(--accent)" fill="var(--ink)" strokeWidth=".85"
        d={'M0 '+(116+y)+' Q55 '+(40+y*1.7)+' 135 '+(92+y*.8)+' T285 '+(78+y*1.3)+' T440 '+(90+y)+' V225H0Z'}/>
    })}
  </svg>
}

function Experience() {
  const [current,select] = useState(0)
  const {title,company,date,location,summary,work} = jobs[current]
  return <section className="wrap block" id="experience">
    <h2>Where I’ve <em>worked</em></h2>
    <div className="career">
      <div className="employers" role="group" aria-label="Select an employer">
        {jobs.map(({company},i)=>
          <button key={company} aria-pressed={i===current} aria-controls="role" onClick={()=>select(i)}>
            {company}<ArrowRight/>
          </button>
        )}
        <Ridge current={current}/>
      </div>
      <article id="role" className="role" aria-label={company} aria-live="polite">
        <div key={company} className="entry"><small>{date}  /  {location}</small>
        <h3>{title}</h3>
        <p>{summary}</p>
        {work?.map(([label,detail],i)=>
          <details key={label} open={i===0}>
            <summary>{label}<Plus size={20}/></summary>
            <p>{detail}</p>
          </details>
        )}
        </div>
      </article>
    </div>
  </section>
}

function Skills() {
  const [selected,setSelected] = useState(0)
  return <section id="skills">
    <div className="wrap block">
      <div className="toolHeading"><h2>My <em>toolkit</em></h2><Mark/></div>
      <div className="filters" role="group" aria-label="Choose a skill category">
        {skills.map(([label],i)=>
          <button key={label} aria-pressed={selected===i} aria-controls="skill-list" onClick={()=>setSelected(i)}>{label}</button>
        )}
      </div>
      <ul id="skill-list" aria-live="polite" aria-label={skills[selected][0]}>
        {skills[selected][1].split(', ').map((term,i)=>
          <li key={term} style={{'--order':i}}>{term}</li>
        )}
      </ul>
    </div>
  </section>
}

function Education() {
  return <section className="wrap block learning" id="education">
    <Pages/>
    <div>
      <h2>How I <em>learned</em></h2>
      <p>I studied multimedia at the University of Calicut. From there, I moved into web development, building applications with Python, Django and React before specializing in backend systems and applied AI.</p>
      {educationItems.map(item=><article key={item.id}>
        <small>{item.period}</small>
        <h4>{item.certificate?<a href={item.certificate} target="_blank" rel="noopener noreferrer">{item.title} <ArrowUpRight/></a>:item.title}</h4>
        <p>{item.institution}{item.type==='degree' && ' · Ranked 2nd · 7.8 CGPA'}</p>
      </article>)}
      <h3>Certifications</h3>
      {certifications.map(cert=><a className="cert" key={cert.id} href={cert.link} target="_blank" rel="noopener noreferrer">
        <div>{cert.title}<small>{cert.issuer}</small></div><ArrowUpRight/>
      </a>)}
    </div>
  </section>
}

export default function App() {
  const [paused,setPaused] = useState(false)
  return <div id="top" className={paused?"paused":""}>
    <Nav/>
    <main>
      <Intro/>
      <Expertise paused={paused} toggle={()=>setPaused(!paused)}/>
      <Experience/>
      <Skills/>
      <Education/>
    </main>
    <footer id="contact">
      <Tide/>
      <div className="wrap">
        <Mark/>
        <h2>Get in <em>touch<span>.</span></em></h2>
        <a href={links.emailHref}>{links.email} <ArrowUpRight/></a>
        <a href={links.phoneHref}>{links.phone}</a>
        <div className="meta"><Socials includeLeetCode/><a href="#top" aria-label="Back to top">Back to top <ArrowUp size={16}/></a></div>
      </div>
    </footer>
  </div>
}
