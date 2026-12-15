import { useState } from 'react'
import { Mail, Phone, Github, Linkedin, Send } from 'lucide-react'
import Section from './Section'
import { profile } from '../data/profile'
const empty = { name: '', email: '', subject: '', message: '' }
const validate = v => {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your full name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject (3+ characters).'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}
export default function Contact() {
  const [v, setV] = useState(empty), [err, setErr] = useState({}), [status, setStatus] = useState({ s: 'idle', m: '' })
  const change = e => setV({ ...v, [e.target.name]: e.target.value })
  const submit = async e => {
    e.preventDefault()
    const er = validate(v); setErr(er)
    if (Object.keys(er).length) return
    if (!profile.formspreeId) return setStatus({ s: 'error', m: 'The form is not connected yet. Add VITE_FORMSPREE_ID to your .env file, or email me directly.' })
    setStatus({ s: 'loading', m: '' })
    try {
      const r = await fetch('https://formspree.io/f/' + profile.formspreeId, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) })
      if (!r.ok) throw new Error()
      setV(empty); setStatus({ s: 'ok', m: 'Message sent. I will reply to your email soon.' })
    } catch { setStatus({ s: 'error', m: 'Message not sent. Check your connection and try again, or email me directly.' }) }
  }
  const field = (name, label, type = 'text', area) => { const P = area ? 'textarea' : 'input'
    return (<div className="field"><label htmlFor={name}>{label}</label>
      <P id={name} name={name} type={area ? undefined : type} rows={area ? 5 : undefined} value={v[name]} onChange={change} aria-invalid={!!err[name]} aria-describedby={err[name] ? name + '-e' : undefined} />
      {err[name] && <span id={name + '-e'} className="err">{err[name]}</span>}</div>) }
  return (<Section id="contact" title="Contact" intro="Open to fresher roles and internships. Send a message and I will get back to you."><div className="two">
    <form onSubmit={submit} noValidate className="reveal">
      {field('name', 'Full name')}{field('email', 'Email', 'email')}{field('subject', 'Subject')}{field('message', 'Message', 'text', true)}
      <button className="btn" disabled={status.s === 'loading'}><Send size={18} /> {status.s === 'loading' ? 'Sending...' : 'Send message'}</button>
      <p role="status" className={'status ' + status.s}>{status.m}</p>
    </form>
    <ul className="info reveal">
      <li><Mail /> <a href={'mailto:' + profile.email}>{profile.email}</a></li>
      <li><Phone /> <a href={'tel:' + profile.phone}>{profile.phone}</a></li>
      <li><Linkedin /> <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
      <li><Github /> <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
    </ul></div></Section>)
}
