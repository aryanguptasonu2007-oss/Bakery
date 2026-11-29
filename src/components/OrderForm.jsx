
import { useState, useEffect } from 'react'
import { MessageCircle, ArrowRight, Upload, X } from 'lucide-react'
import { OPTIONS, WHATSAPP_NUMBER } from '../config/siteConfig.js'
import { cards } from '../config/images.js'
import PageHead from './PageHead.jsx'
import Reveal from './Reveal.jsx'

const empty = {
  name: '',
  phone: '',
  occasion: '',
  flavour: '',
  size: '',
  tiers: '',
  date: '',
  notes: ''
}

const zoomButtonStyle = {
  width: 38,
  height: 38,
  border: 'none',
  borderRadius: '50%',
  background: '#FFF7EB',
  color: '#3A5565',
  fontSize: 24,
  fontWeight: 'bold',
  display: 'grid',
  placeItems: 'center',
  cursor: 'pointer'
}

const Sel = ({ label, k, opts, f, set, err, req, ph }) => (
  <label className="fld">
    <span>{label}{req && ' *'}</span>
    <select
      value={f[k]}
      onChange={e => set(k, e.target.value)}
      aria-invalid={!!err[k]}
    >
      <option value="">{ph}</option>
      {opts.map(o => <option key={o}>{o}</option>)}
    </select>
    {err[k] && <em className="err">{err[k]}</em>}
  </label>
)

export default function OrderForm() {
  const [f, setF] = useState(empty)
  const [err, setErr] = useState({})
  const [file, setFile] = useState(null)
  const [msg, setMsg] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [zoom, setZoom] = useState(1)

  const set = (k, v) => {
    setF(s => ({ ...s, [k]: v }))
    setErr(e => ({ ...e, [k]: '' }))
  }

  const d = new Date()
  const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

  useEffect(() => {
    if (!menuOpen) return

    const handleKey = e => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setZoom(1)
      }
    }

    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const openMenu = () => {
    setZoom(1)
    setMenuOpen(true)
  }

  const closeMenu = () => {
    setMenuOpen(false)
    setZoom(1)
  }

  const validate = () => {
    const e = {}

    if (!f.name.trim()) e.name = 'Please enter your name.'
    if (!/^\+?[\d\s-]{7,}$/.test(f.phone.trim())) {
      e.phone = 'Please enter a valid phone number.'
    }
    if (!f.occasion) e.occasion = 'Please choose an occasion.'
    if (!f.flavour) e.flavour = 'Please choose a flavour.'
    if (!f.size) e.size = 'Please choose a size.'
    if (f.date && f.date < today) {
      e.date = 'Please choose today or a future date.'
    }
    if (!f.notes.trim()) {
      e.notes = 'Please share a few design ideas.'
    }

    if (file && !/^image\/(jpeg|png)$/.test(file.type)) {
      e.file = 'Only JPG or PNG images are allowed.'
    } else if (file && file.size > 5 * 1024 * 1024) {
      e.file = 'Image must be under 5 MB.'
    }

    return e
  }

  const buildMessage = () => [
    '*New Cake Order Request – Cake Cottage By Vaishnavi*',
    '',
    `*Name:* ${f.name.trim()}`,
    `*Phone:* ${f.phone.trim()}`,
    `*Occasion:* ${f.occasion}`,
    `*Flavour:* ${f.flavour}`,
    `*Size:* ${f.size}`,
    f.tiers && `*Tiers:* ${f.tiers}`,
    f.date && `*Date needed:* ${f.date}`,
    '',
    '*Design instructions:*',
    f.notes.trim(),
    file && '',
    file && `(I have a reference image "${file.name}" and will send it in this chat.)`
  ].filter(x => x !== false && x !== null && x !== undefined).join('\n')

  const submit = ev => {
    ev.preventDefault()
    setMsg('')

    const e = validate()
    setErr(e)

    if (Object.keys(e).length) {
      setTimeout(() => {
        document.querySelector('.err')?.scrollIntoView({
          block: 'center',
          behavior: 'smooth'
        })
      }, 50)
      return
    }

    const num = WHATSAPP_NUMBER.replace(/\D/g, '')

    if (!num) {
      setMsg('Ordering is not live yet: the bakery WhatsApp number has not been added. (Owner: set WHATSAPP_NUMBER in src/config/siteConfig.js.)')
      return
    }

    window.open(
      `https://wa.me/${num}?text=${encodeURIComponent(buildMessage())}`,
      '_blank',
      'noopener'
    )

    setMsg('WhatsApp should now be open with your message ready. Your request is only sent once you press Send there.')
  }

  return (
    <section className="page">
      <PageHead
        title="Place Your Order"
        sub="Share your cake requirements and we'll make it special."
      />

      <div className="order-wrap">

        <Reveal className="order-pic">
          <div
            style={
              cards['order-side']
                ? { backgroundImage: `url(${cards['order-side']})` }
                : null
            }
          >
            {cards['order-side'] ? (
              <button
                type="button"
                onClick={openMenu}
                aria-label="Open cake menu in full screen"
                title="Click to view full menu"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'zoom-in'
                }}
              />
            ) : (
              <span>Add src/assets/cards/order-side.jpg</span>
            )}
          </div>
        </Reveal>

        <Reveal
          as="form"
          className="order-form"
          onSubmit={submit}
          noValidate
        >

          <div className="row">
            <label className="fld">
              <span>Your Name *</span>
              <input
                value={f.name}
                onChange={e => set('name', e.target.value)}
                placeholder="Enter your name"
                autoComplete="name"
                aria-invalid={!!err.name}
              />
              {err.name && <em className="err">{err.name}</em>}
            </label>

            <label className="fld">
              <span>Phone Number *</span>
              <input
                type="tel"
                value={f.phone}
                onChange={e => set('phone', e.target.value)}
                placeholder="Enter your phone number"
                autoComplete="tel"
                aria-invalid={!!err.phone}
              />
              {err.phone && <em className="err">{err.phone}</em>}
            </label>
          </div>

          <div className="row">
            <Sel
              label="Occasion"
              k="occasion"
              opts={OPTIONS.occasions}
              f={f}
              set={set}
              err={err}
              req
              ph="Select occasion"
            />

            <Sel
              label="Cake Flavour"
              k="flavour"
              opts={OPTIONS.flavours}
              f={f}
              set={set}
              err={err}
              req
              ph="Select flavour"
            />
          </div>

          <div className="row">
            <Sel
              label="Cake Size"
              k="size"
              opts={OPTIONS.sizes}
              f={f}
              set={set}
              err={err}
              req
              ph="Select size"
            />

            <Sel
              label="Number of Tiers (Optional)"
              k="tiers"
              opts={OPTIONS.tiers}
              f={f}
              set={set}
              err={err}
              ph="Select tiers"
            />
          </div>

          <label className="fld">
            <span>Preferred Delivery / Pickup Date</span>
            <input
              type="date"
              min={today}
              value={f.date}
              onChange={e => set('date', e.target.value)}
            />
            {err.date && <em className="err">{err.date}</em>}
          </label>

          <label className="fld">
            <span>Design Ideas / Instructions *</span>
            <textarea
              rows="4"
              value={f.notes}
              onChange={e => set('notes', e.target.value)}
              placeholder="Tell us your design ideas or special requests…"
              aria-invalid={!!err.notes}
            />
            {err.notes && <em className="err">{err.notes}</em>}
          </label>

          <div className="fld">
            <span>Reference Image (Optional)</span>

            <label className="file">
              <Upload size={15} />
              Choose Image
              <input
                type="file"
                accept="image/jpeg,image/png"
                hidden
                onChange={e => {
                  setFile(e.target.files[0] || null)
                  setErr(x => ({ ...x, file: '' }))
                }}
              />
            </label>

            <small>
              {file
                ? file.name
                : 'JPG, PNG – Max 5MB. You will attach it in WhatsApp.'}
            </small>

            {err.file && <em className="err">{err.file}</em>}
          </div>

          <button className="wa" type="submit">
            <MessageCircle size={18} />
            Order via WhatsApp
            <ArrowRight size={18} />
          </button>

          {msg && <p className="note" role="status">{msg}</p>}

        </Reveal>
      </div>

      {menuOpen && cards['order-side'] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Cake menu full screen preview"
          onClick={closeMenu}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(20, 25, 30, 0.96)',
            overflow: 'auto',
            padding: '70px 20px 110px',
            boxSizing: 'border-box'
          }}
        >

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu preview"
            style={{
              position: 'fixed',
              top: 15,
              right: 20,
              width: 45,
              height: 45,
              border: 'none',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              zIndex: 10001
            }}
          >
            <X size={26} />
          </button>

          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: 'max-content',
              minWidth: '100%',
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <img
              src={cards['order-side']}
              alt="Cake Cottage By Vaishnavi cake menu with flavours and prices"
              style={{
                display: 'block',
                width: `calc((100vw - 40px) * ${zoom})`,
                maxWidth: 'none',
                height: 'auto',
                objectFit: 'contain',
                borderRadius: 8,
                boxShadow: '0 15px 50px rgba(0,0,0,0.4)'
              }}
            />
          </div>

          <div
            onClick={e => e.stopPropagation()}
            style={{
              position: 'fixed',
              bottom: 20,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 14px',
              borderRadius: 40,
              background: 'rgba(255,255,255,0.18)',
              backdropFilter: 'blur(12px)',
              zIndex: 10001
            }}
          >

            <button
              type="button"
              onClick={() => setZoom(z => Math.max(0.5, +(z - 0.25).toFixed(2)))}
              disabled={zoom <= 0.5}
              style={{
                ...zoomButtonStyle,
                opacity: zoom <= 0.5 ? 0.4 : 1
              }}
              aria-label="Zoom out"
            >
              −
            </button>

            <span
              style={{
                color: '#fff',
                minWidth: 55,
                textAlign: 'center',
                fontSize: 14
              }}
            >
              {Math.round(zoom * 100)}%
            </span>

            <button
              type="button"
              onClick={() => setZoom(z => Math.min(2.5, +(z + 0.25).toFixed(2)))}
              disabled={zoom >= 2.5}
              style={{
                ...zoomButtonStyle,
                opacity: zoom >= 2.5 ? 0.4 : 1
              }}
              aria-label="Zoom in"
            >
              +
            </button>

            <button
              type="button"
              onClick={() => setZoom(1)}
              style={{
                ...zoomButtonStyle,
                width: 'auto',
                padding: '0 13px',
                fontSize: 13
              }}
            >
              Reset
            </button>

          </div>
        </div>
      )}

    </section>
  )
}
