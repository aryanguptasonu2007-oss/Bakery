import { useEffect, useState, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import gsap from 'gsap'
import { cakes } from '../config/images.js'
import PageHead from './PageHead.jsx'
import Reveal from './Reveal.jsx'

export default function Gallery() {
  const [i, setI] = useState(null)
  const n = cakes.length
  const close = () => setI(null)
  const step = useCallback((d) => setI(v => (v + d + n) % n), [n])
  useEffect(() => {
    if (i === null) return
    const k = (e) => e.key === 'Escape' ? close() : e.key === 'ArrowRight' ? step(1) : e.key === 'ArrowLeft' && step(-1)
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [i === null, step])
  useEffect(() => { if (i !== null) gsap.fromTo('.lb img', { opacity: 0, scale: .96 }, { opacity: 1, scale: 1, duration: .45, ease: 'power2.out' }) }, [i])
  return (
    <section className="page">
      <PageHead title="Our Creations" sub="Every cake tells a story." />
      {n === 0 ? (
        <div className="empty"><p>Your gallery is ready and waiting.</p>
          <small>Add your cake photos to <code>src/assets/cakes/</code> (e.g. 01.jpg, 02.jpg) and they will appear here automatically.</small></div>
      ) : (
        <div className="grid">{cakes.map((c, k) => (
          <Reveal key={c.id} delay={(k % 4) * .06}>
            <button className="tile" onClick={() => setI(k)} aria-label={`Open ${c.alt}`}><img src={c.src} alt={c.alt} loading="lazy" decoding="async" /></button>
          </Reveal>))}</div>)}
      {i !== null && (
        <div className="lb" role="dialog" aria-modal="true" aria-label="Cake preview" onClick={close}>
          <button className="x" onClick={close} aria-label="Close"><X /></button>
          {n > 1 && <button className="nv p" onClick={e => { e.stopPropagation(); step(-1) }} aria-label="Previous"><ChevronLeft /></button>}
          <img src={cakes[i].src} alt={cakes[i].alt} onClick={e => e.stopPropagation()} />
          {n > 1 && <button className="nv n" onClick={e => { e.stopPropagation(); step(1) }} aria-label="Next"><ChevronRight /></button>}
        </div>)}
    </section>)
}
