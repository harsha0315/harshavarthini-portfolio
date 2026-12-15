import { Github, Linkedin, ArrowUp } from 'lucide-react'
import { profile, navLinks } from '../data/profile'
export default function Footer() {
  return (<footer className="footer"><div className="wrap foot-in">
    <div><strong>{profile.name}</strong><p className="meta">Software developer and data analytics enthusiast.</p></div>
    <nav aria-label="Footer"><ul className="chips">{navLinks.map(l => <li key={l}><a href={'#' + l.toLowerCase()}>{l}</a></li>)}</ul></nav>
    <div className="row social"><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
      <button className="top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp /></button></div>
    <p className="meta copy">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
  </div></footer>)
}
