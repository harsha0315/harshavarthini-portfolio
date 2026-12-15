import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile, navLinks } from '../data/profile'
export default function Navbar() {
  const [open, setOpen] = useState(false), [active, setActive] = useState('home'), [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    navLinks.forEach(l => { const el = document.getElementById(l.toLowerCase()); el && io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])
  return (<header className={'nav' + (solid ? ' solid' : '')}><nav className="wrap nav-in" aria-label="Main">
    <a href="#home" className="logo">{profile.name}</a>
    <ul className={'links' + (open ? ' open' : '')}>
      {navLinks.map(l => <li key={l}><a href={'#' + l.toLowerCase()} className={active === l.toLowerCase() ? 'active' : ''} aria-current={active === l.toLowerCase() ? 'page' : undefined} onClick={() => setOpen(false)}>{l}</a></li>)}
      <li><a className="btn sm" href={profile.resumePath} target="_blank" rel="noreferrer">Resume</a></li>
    </ul>
    <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </nav></header>)
}
