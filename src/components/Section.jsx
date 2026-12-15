export default function Section({ id, title, intro, children }) {
  return (<section id={id} className="section"><div className="wrap">
    <h2 className="reveal">{title}</h2>{intro && <p className="lead reveal">{intro}</p>}{children}</div></section>)
}
