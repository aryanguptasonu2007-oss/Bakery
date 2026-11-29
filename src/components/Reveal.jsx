import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export default function Reveal({ children, as: T = 'div', className = '', delay = 0, ...p }) {
  const ref = useRef(null)
  useEffect(() => {
    const t = gsap.fromTo(ref.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .9, delay, ease: 'power2.out',
      scrollTrigger: { trigger: ref.current, start: 'top 95%', once: true } })
    return () => { t.scrollTrigger?.kill(); t.kill() }
  }, [])
  return <T ref={ref} className={className} {...p}>{children}</T>
}
