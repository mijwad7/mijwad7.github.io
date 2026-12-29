import { useEffect, useRef } from 'react'
import './motion-studies.css'

// Each study is scaled as a unit so that its motion paths stay in SVG coordinates.
function Study({ name, children, viewBox = '0 0 360 240' }) {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      ref.current?.classList.toggle('in-view', entry.isIntersecting)
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return <svg ref={ref} viewBox={viewBox} className={'study '+name} aria-hidden="true" fill="none" stroke="currentColor">
    {children}
  </svg>
}

const series = (length, draw) => Array.from({length}, (_, i) => draw(i))

function Agents() {
  return <Study name="agents">
    <g transform="translate(180 120)">
      <g className="orbits">
        {series(18,i=>
          <g key={i} transform={'rotate('+10*i+')'}>
            <ellipse rx="107" ry="45" strokeWidth=".9"/>
            {i%6===0 && <ellipse className="satellite" rx="107" ry="45" pathLength="100" stroke="var(--paper)" strokeWidth="8"
              style={{animationDelay:-i*1.1+'s'}}/>}
          </g>
        )}
      </g>
      <circle className="core" r="27" fill="currentColor"/>
    </g>
  </Study>
}

function Workflow() {
  return <Study name="flow">
    {series(3,i=>{
      const y = 51+i*69
      const route = 'M14 '+y+' C110 '+y+' 89 120 180 120 S250 '+y+' 346 '+y
      return <g key={i}>
        {series(9,j=>{
          const offset=(j-4)*3.6
          return <path key={j} d={'M14 '+y+' C110 '+(y+offset*2)+' 89 '+(120+offset)+' 180 '+(120+offset)+' S250 '+(y-offset*2)+' 346 '+y}
            strokeWidth=".95" opacity=".84"/>
        })}
        {[14,346].map(x=><circle key={x} cx={x} cy={y} r="6" fill="currentColor"/>)}
        <path className="packet" d={route} pathLength="100" stroke="var(--paper)" strokeWidth="7"
          style={{animationDelay:-i*1.15+'s'}}/>
      </g>
    })}
    <path d="M180 92L208 120L180 148L152 120Z" fill="var(--ink)" strokeWidth="1.5"/>
    <path className="relay" d="M180 104L196 120L180 136L164 120Z" fill="currentColor"/>
  </Study>
}

function Software() {
  return <Study name="layers">
    {series(4,i=>
      <g key={i} transform={'translate(180 '+(171-i*34)+')'}>
        <g className="layer" style={{animationDelay:-i*.34+'s'}}>
          <path d="M-114 0L0-49L114 0L0 49Z" fill="var(--ink)" strokeWidth="1.6"/>
          {series(8,j=><path key={j} d={'M-114 '+j+'l114 49 114-49'} strokeWidth=".8" opacity={1-j*.1}/>)}
          {i===3 && <>
            {series(4,j=><path key={j} d="M-96 0L0-41L96 0L0 41Z" transform={'scale('+(1-j*.19)+')'}/>)}
            <path d="M-27 0L0-12L27 0L0 12Z" fill="currentColor"/>
          </>}
        </g>
      </g>
    )}
  </Study>
}

export { Agents, Workflow, Software }

export function Pages() {
  return <Study name="pages" viewBox="0 0 480 430">
    <g className="dawn">
      <circle cx="240" cy="157" r="75" fill="currentColor"/>
      {series(49,i=><path key={i} d="M240 62V26" transform={'rotate('+(i-24)*4+' 240 157)'} strokeWidth=".85"/>)}
    </g>
    {[1,-1].map(side=>
      <g key={side} transform={'translate(240 375) scale('+side+' 1)'}>
        {series(26,i=>
          <path className="leaf" key={i} style={{'--i':i}}
            d={'M0 0 Q40 '+(-60-i*4)+' '+(220-i*5.8)+' '+(-40-i*9)+' L'+(214-i*5.8)+' '+(-94-i*7.6)+' Q42 '+(-146-i*4)+' 0 -70Z'}
            fill="var(--ink)" strokeWidth="1.15"/>
        )}
      </g>
    )}
  </Study>
}

export function Tide() {
  return <Study name="tide" viewBox="0 0 640 320">
    <circle className="evening" cx="338" cy="133" r="101" fill="currentColor"/>
    {series(32,i=>
      <path key={i} className="wave" style={{animationDelay:-i*.14+'s'}}
        d={'M-70 '+(133+i*5)+' Q54 '+(238+i*2)+' 212 '+(162+i*4)+' T510 '+(142+i*5)+' T790 '+(118+i*6)+' V420H-70Z'}
        fill="var(--ink)" strokeWidth="1.15"/>
    )}
  </Study>
}
