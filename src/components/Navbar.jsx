import { useState } from 'react'
import { Menu, X, Mail } from 'lucide-react'
import Logo from './Logo.jsx'
const links = [['home', 'Home'], ['creations', 'Our Creations'], ['order', 'Place Your Order'], ['reviews', 'Reviews']]
export default function Navbar({ page, go, goContact, overlay }) {
  const [open, setOpen] = useState(false)
  const nav = (p) => { setOpen(false); go(p) }
  return (
    <header className={'nav' + (overlay ? ' overlay' : '')}>
      <Logo onClick={() => nav('home')} />
      <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'open' : ''} aria-label="Main">
        {links.map(([k, l]) => <button key={k} className={page === k ? 'active' : ''} onClick={() => nav(k)}>{l}</button>)}
        <button className="contact-btn" onClick={() => { setOpen(false); goContact() }}><Mail size={15} /> Contact</button>
      </nav>
    </header>)
}
