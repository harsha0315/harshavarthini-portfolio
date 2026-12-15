import { Download, Eye } from 'lucide-react'
import { profile } from '../data/profile'
export default function Resume() {
  return (<section id="resume" className="section"><div className="wrap"><div className="resume reveal">
    <div><h2>Hiring for a fresher role?</h2><p className="lead">My resume covers my projects, skills and education on one page. CGPA 8.36, graduated 2026.</p></div>
    <div className="row"><a className="btn" href={profile.resumePath} download="Harshavarthini_S_Resume.pdf"><Download size={18} /> Download Resume</a>
      <a className="btn ghost" href={profile.resumePath} target="_blank" rel="noreferrer"><Eye size={18} /> View Resume</a></div>
  </div></div></section>)
}
