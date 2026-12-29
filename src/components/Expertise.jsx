import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { specialties } from '../data/profile'
import { Agents, Workflow, Software } from './MotionStudies'

const studies = [Agents, Workflow, Software]

export default function Expertise({paused,toggle}) {
  const [selected,select] = useState(0)
  const Graphic = studies[selected]
  return <section className="wrap block" id="expertise">
    <h2>What I <em>build</em></h2>
    <div className="studio">
      <div className="choices" role="group" aria-label="Explore my work">
        {specialties.map(([title,copy,tools],i)=>
          <article key={title}>
            <h3>
              <button aria-expanded={selected===i} aria-controls={'specialty-'+i} onClick={()=>select(i)}>
                <small>0{i+1}</small>{title}
              </button>
            </h3>
            <div className="description" id={'specialty-'+i} aria-hidden={selected!==i}>
              <div><p>{copy}</p><small>{tools}</small></div>
            </div>
          </article>
        )}
      </div>
      <div className="stage">
        <Graphic/>
        <button className="pause" onClick={toggle} aria-label={paused?'Play motion graphics':'Pause motion graphics'}>
          {paused?<Play size={15}/>:<Pause size={15}/>}
        </button>
      </div>
    </div>
  </section>
}
