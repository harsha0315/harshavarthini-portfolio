import Section from './Section'
import { education } from '../data/timeline'
export default function Education() {
  return (<Section id="education" title="Education"><ol className="timeline">
    {education.map(e => (<li key={e.degree} className="reveal"><h3>{e.degree}</h3><p className="meta">{e.school}</p><p className="meta">{e.period} | {e.score}</p></li>))}</ol></Section>)
}
