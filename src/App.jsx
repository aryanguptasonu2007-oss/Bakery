import { useState, useRef, useEffect, useCallback } from 'react'
import gsap from 'gsap'
import Entrance from './components/Entrance.jsx'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import Gallery from './components/Gallery.jsx'
import OrderForm from './components/OrderForm.jsx'
import Reviews from './components/Reviews.jsx'
import Contact from './components/Contact.jsx'
import Floral from './components/Floral.jsx'

const pages = { home: Home, creations: Gallery, order: OrderForm, reviews: Reviews }
export default function App() {
  const [entered, setEntered] = useState(false)
  const [page, setPage] = useState('home')
  const main = useRef(null), busy = useRef(false)

  const go = useCallback((p) => {
    if (busy.current || p === page) return window.scrollTo({ top: 0, behavior: 'smooth' })
    busy.current = true
    gsap.to(main.current, { opacity: 0, y: 12, duration: .3, onComplete: () => {
      setPage(p); window.scrollTo(0, 0)
      requestAnimationFrame(() => gsap.to(main.current, { opacity: 1, y: 0, duration: .5, onComplete: () => { busy.current = false } }))
    } })
  }, [page])
  const goContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  useEffect(() => { if (entered) gsap.fromTo(main.current, { opacity: 0 }, { opacity: 1, duration: .9 }) }, [entered])

  if (!entered) return <Entrance onEnter={() => setEntered(true)} />
  const Page = pages[page]
  return (
    <div className={'app p-' + page}>
      <Navbar page={page} go={go} goContact={goContact} overlay={page === 'home'} />
      <main ref={main}>
        {page !== 'home' && <><Floral className="fl-l" /><Floral className="fl-r" /></>}
        <Page go={go} />
        <Contact />
      </main>
    </div>)
}
