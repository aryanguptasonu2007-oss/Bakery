import { Phone, MessageCircle, Instagram, Mail, MapPin, Clock } from 'lucide-react'
import { CONTACT as C } from '../config/siteConfig.js'
import Reveal from './Reveal.jsx'
const Item = ({ Icon, label, text, href }) => (
  <li><Icon size={18} /><div><small>{label}</small>{href ? <a href={href} target="_blank" rel="noopener noreferrer">{text}</a> : <span>{text}</span>}</div></li>)
export default function Contact() {
  return (
    <Reveal as="footer" className="contact" id="contact">
      <h2>Contact</h2>
      <ul>
        <Item Icon={Phone} label="Phone" text={C.phone} />
        <Item Icon={MessageCircle} label="WhatsApp" text={C.whatsapp} />
        <Item Icon={Instagram} label="Instagram" text={C.instagramLabel} href={C.instagram || undefined} />
        <Item Icon={Mail} label="Email" text={C.emailLabel} href={C.email ? `mailto:${C.email}` : undefined} />
        <Item Icon={MapPin} label="Address" text={C.address} />
        <Item Icon={Clock} label="Hours" text={C.hours} />
      </ul>
      <p className="copy">© Cake Cottage By Vaishnavi – Custom Cakes</p>
    </Reveal>)
}
