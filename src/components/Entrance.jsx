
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
    <section
      className="entrance"
      ref={root}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        backgroundImage: "url('/FrontView.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div
        className="entrance-content"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%'
        }}
      >
        <button
          onClick={open}
          aria-label="Welcome"
          style={{
            position: 'absolute',
            left: '50%',
            top: '68%',
            transform: 'translate(-50%, -50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 22px',
            border: '1px solid rgba(255,255,255,0.8)',
            borderRadius: '30px',
            background: 'rgba(75, 101, 111, 0.65)',
            color: '#fff7eb',
            fontSize: '14px',
            letterSpacing: '1px',
            cursor: 'pointer',
            backdropFilter: 'blur(5px)',
            whiteSpace: 'nowrap'
          }}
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
          style={{
            position: 'absolute',
            left: '39%',
            top: '32%',
            width: '27%',
            height: '62%',
            cursor: 'pointer'
          }}
        />
      </div>
    </section>
  )
}
