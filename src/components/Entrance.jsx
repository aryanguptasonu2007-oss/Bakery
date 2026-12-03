
import { useRef } from 'react'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-react'

export default function Entrance({ onEnter }) {
  const root = useRef(null)
  const busy = useRef(false)

  const open = () => {
    if (busy.current) return

    busy.current = true

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onEnter()
      return
    }

    const timeline = gsap.timeline({
      onComplete: onEnter
    })

    timeline
      .to('.entrance-content', {
        scale: 1.12,
        duration: 1.5,
        ease: 'power2.in'
      })
      .to(root.current, {
        opacity: 0,
        duration: 0.6,
        ease: 'power1.in'
      }, '-=0.5')
  }

  return (
    <section className="entrance" ref={root}>
      <img
        className="entrance-bg"
        src="/FrontView.png"
        alt="Cake Cottage By Vaishnavi storefront"
      />

      <div className="entrance-content">
        <button
          onClick={open}
          aria-label="Welcome"
          className="entrance-welcome"
        >
          Welcome
          <ArrowRight size={17} />
        </button>

        <div
          onClick={open}
          role="button"
          tabIndex={0}
          aria-label="Enter the bakery"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              open()
            }
          }}
          className="entrance-door"
        />
      </div>
    </section>
  )
}
