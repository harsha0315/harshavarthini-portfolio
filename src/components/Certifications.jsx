import { Award } from 'lucide-react'
import Section from './Section'
import { certifications, achievements } from '../data/timeline'
export default function Certifications() {
  return (<Section id="certifications" title="Certifications & achievements"><div className="grid2">
    {certifications.map(c => (<article key={c.title} className="card cert reveal">
      <div className="thumb sm">{c.image ? <img src={c.image} alt={c.title + ' certificate'} loading="lazy" width="200" height="140" /> : <Award size={28} />}</div>
      <div><h3>{c.title}</h3><p className="meta">{c.issuer}</p>
        {c.link ? <a href={c.link} target="_blank" rel="noreferrer">View certificate</a> : <span className="meta">Certificate link: add in src/data/timeline.js</span>}</div></article>))}
  </div>
  <h3 className="sub reveal">Sports and NCC</h3><ul className="chips reveal">{achievements.map(a => <li key={a}>{a}</li>)}</ul></Section>)
}
