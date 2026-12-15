import { Github, ExternalLink, Image } from 'lucide-react'
import Section from './Section'
import { projects } from '../data/projects'
const Link = ({ href, icon: I, children }) => href
  ? <a className="btn sm ghost" href={href} target="_blank" rel="noreferrer"><I size={16} /> {children}</a>
  : <span className="btn sm ghost off" title="Add this URL in src/data/projects.js"><I size={16} /> {children} (add link)</span>
export default function Projects() {
  return (<Section id="projects" title="Projects" intro="Things I've built, from AI tools to full-stack apps."><div className="grid2">
    {projects.map(p => (<article key={p.title} className="card proj reveal">
      <div className="thumb">{p.image ? <img src={p.image} alt={p.title + ' preview'} loading="lazy" width="600" height="340" /> : <Image size={36} aria-label="Project preview placeholder" />}</div>
      <h3>{p.title} <small>{p.year}</small></h3><p>{p.description}</p>
      <ul className="feat">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
      <ul className="chips">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
      <div className="row"><Link href={p.github} icon={Github}>GitHub</Link><Link href={p.demo} icon={ExternalLink}>Live Demo</Link></div>
    </article>))}</div></Section>)
}
