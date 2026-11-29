import { Star } from 'lucide-react'
import { REVIEWS } from '../config/siteConfig.js'
import PageHead from './PageHead.jsx'
import Reveal from './Reveal.jsx'
export default function Reviews() {
  return (
    <section className="page">
      <PageHead title="Customer Reviews" sub="Sweet words from our happy customers." />
      <div className="rgrid">{REVIEWS.map((r, k) => (
        <Reveal key={k} className="rcard" delay={(k % 3) * .08}>
          <span className="q">“</span>
          {r.sample && <b className="sample">Review</b>}
          <p>{r.text}</p>
          {r.photo && <img src={r.photo} alt={`Cake by ${r.name}`} loading="lazy" />}
          <footer><strong>{r.name}</strong>
            <span role="img" aria-label={`${r.rating} out of 5 stars`}>{[1, 2, 3, 4, 5].map(s => <Star key={s} size={15} fill={s <= r.rating ? '#E8B64C' : 'none'} stroke="#E8B64C" />)}</span></footer>
        </Reveal>))}</div>
    </section>)
}
