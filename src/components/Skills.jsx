import * as Icons from 'lucide-react'
import Section from './Section'
import { skills } from '../data/skills'
export default function Skills() {
  return (<Section id="skills" title="Skills" intro="Tools I use in my projects and coursework."><div className="grid3">
    {skills.map(s => { const I = Icons[s.icon] || Icons.Code2
      return (<article key={s.title} className="card reveal"><I className="ico" /><h3>{s.title}</h3>
        <ul className="chips">{s.items.map(i => <li key={i}>{i}</li>)}</ul></article>) })}
  </div></Section>)
}
