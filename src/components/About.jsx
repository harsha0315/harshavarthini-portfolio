import { BarChart3, Code2, Database, Sparkles } from 'lucide-react'

const facts = [
  { label: 'Education', value: 'B.E. CSE (2026)' },
  { label: 'Core focus', value: 'Software & AI' },
  { label: 'Data analytics', value: 'Power BI & SQL' },
]

export default function About() {
  return (<section id="about" className="section about-section"><div className="wrap about-layout">
    <div className="about-copy reveal">
      <p className="about-kicker">ABOUT ME <Sparkles size={15} aria-hidden="true" /></p>
      <h2>About me</h2>
      <div className="about-bio">
        <p>I'm a Computer Science graduate (B.E., April 2026) with a strong base in programming, object-oriented design, data structures and MySQL.</p>
        <p>I like building software that solves real problems. My MoM Generator turns meeting recordings into summaries, decisions and action items using speech recognition and LLMs. My Job Portal is a full-stack app with token authentication and a REST API.</p>
        <p>I also work with data. I built business dashboards in Power BI and enjoy turning numbers into clear insights. I'm analytical, I learn new tools quickly, and I'm looking for a fresher role in a software or data-driven team.</p>
      </div>
      <div className="about-facts">{facts.map(fact => (
        <article className="about-fact" key={fact.label}>
          <span>{fact.label}</span>
          <strong>{fact.value}</strong>
        </article>
      ))}</div>
    </div>
    <div className="about-visual reveal" role="img" aria-label="Decorative illustration of software development and data analytics">
      <div className="visual-halo" />
      <div className="visual-code">
        <div className="visual-window-bar"><i /><i /><i /></div>
        <div className="code-lines"><i /><i /><i /><i /><i /><i /></div>
      </div>
      <div className="visual-chart">
        <BarChart3 size={22} />
        <div className="chart-bars"><i /><i /><i /><i /><i /></div>
      </div>
      <div className="visual-laptop">
        <div className="visual-screen"><Code2 size={76} strokeWidth={1.4} /></div>
        <div className="visual-base" />
      </div>
      <div className="visual-database"><Database size={30} strokeWidth={1.5} /></div>
      <Sparkles className="visual-sparkle sparkle-one" size={24} />
      <Sparkles className="visual-sparkle sparkle-two" size={16} />
    </div>
  </div></section>)
}
