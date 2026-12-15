import { Github, Linkedin, Download, ArrowDown } from 'lucide-react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
export default function Hero() {
  return (<section id="home" className="hero"><div className="orb o1" /><div className="orb o2" />
    <div className="wrap hero-in">
      <div className="hero-text">
        <p className="hello">PORTFOLIO / 2026</p>
        <h1><span>{profile.name.split(' ')[0]}</span><span className="hero-accent">Portfolio</span></h1>
        <p className="headline">{profile.headline}</p>
        <p className="lead">Computer Science graduate from Coimbatore. I build Django and React web apps, and an AI tool that turns meeting recordings into summaries and action items.</p>
        <div className="row">
          <a className="btn" href="#projects"><ArrowDown size={18} /> View My Work</a>
          <a className="btn ghost" href={profile.resumePath} download="Harshavarthini_S_Resume.pdf"><Download size={18} /> Download Resume</a>
        </div>
        <div className="row social">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github /></a>
        </div>
      </div>
      <div className="hero-preview reveal" aria-label="Selected portfolio projects">
        <div className="preview-bar"><span className="preview-dots"><i /><i /><i /></span><span>{profile.name}</span><span className="preview-year">PORTFOLIO 2026</span></div>
        <div className="preview-body">
          <div className="preview-nav"><span>Selected work</span><span>About&nbsp;&nbsp; Projects&nbsp;&nbsp; Contact</span></div>
          <p className="preview-kicker">SOFTWARE · DATA · AI</p>
          <h2>Building useful things<br />with thoughtful code.</h2>
          <p className="preview-intro">A collection of projects exploring full-stack development and intelligent tools.</p>
          <div className="preview-projects">{projects.slice(0, 2).map((project, index) => (
            <article className={'preview-project preview-project-' + index} key={project.title}>
              <span className="preview-number">0{index + 1} / FEATURED</span>
              <h3>{project.title.split(':')[0]}</h3>
              <p>{project.description}</p>
              <div className="preview-tags">{project.tech.slice(0, 3).map(tech => <span key={tech}>{tech}</span>)}</div>
            </article>
          ))}</div>
          <div className="preview-footer"><span>DESIGNED TO SOLVE REAL PROBLEMS</span><span className="preview-mark">HS</span></div>
        </div>
      </div>
    </div></section>)
}
