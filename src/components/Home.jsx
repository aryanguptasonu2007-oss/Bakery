import { ArrowRight, Cake, CookingPot, Star } from 'lucide-react'
import { cards, scenes } from '../config/images.js'
const items = [
  ['creations', 'Our Creations', 'Explore our stunning cake collection.', Cake],
  ['order', 'Place Your Order', "Share your ideas and let's create magic.", CookingPot],
  ['reviews', 'Customer Reviews', 'See what our lovely customers say.', Star],
]
export default function Home({ go }) {
  const bg = scenes.interior ? { backgroundImage: `url(${scenes.interior})` } : null
  return (
    <section className="home" style={bg}>
      <div className="lights"><i /><i /></div>
      <div className="welcome">
        <h2 className="script">Welcome to</h2>
        <h1>Cake Cottage By Vaishnavi</h1>
        <p className="tag">Where every cake is a little piece of happiness ♡</p>
      </div>
      <div className="cards3">
        {items.map(([k, t, d, Icon]) => (
          <button key={k} className="big-card" onClick={() => go(k)}>
            <div className="ph" style={cards[k] ? { backgroundImage: `url(${cards[k]})` } : null}>{!cards[k] && <span>Add src/assets/cards/{k}.jpg</span>}</div>
            <div className="body"><i className="ico"><Icon size={20} /></i><h3>{t}</h3><p>{d}</p>
              <span className="go" aria-hidden="true"><ArrowRight size={16} /></span></div>
          </button>))}
      </div>
    </section>)
}
