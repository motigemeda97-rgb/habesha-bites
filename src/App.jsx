import { useMemo, useState } from 'react'
import {
  ArrowRight, ArrowUpRight, Check, ChefHat, ChevronDown, Clock3, Heart,
  Leaf, MapPin, Menu, Minus, Plus, Search, ShoppingBag, Sparkles, Star,
  Truck, Utensils, X
} from 'lucide-react'
import { categories, menuItems } from './data/menu'

const money = (value) => `${value.toLocaleString('en-US')} ETB`

function App() {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('habesha-cart')) || {} } catch { return {} }
  })
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderDone, setOrderDone] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '', note: '' })

  const saveCart = (next) => {
    setCart(next)
    localStorage.setItem('habesha-cart', JSON.stringify(next))
  }
  const add = (id) => saveCart({ ...cart, [id]: (cart[id] || 0) + 1 })
  const change = (id, delta) => {
    const next = { ...cart, [id]: (cart[id] || 0) + delta }
    if (next[id] <= 0) delete next[id]
    saveCart(next)
  }
  const cartItems = menuItems.filter(item => cart[item.id])
  const count = Object.values(cart).reduce((sum, n) => sum + n, 0)
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * cart[item.id], 0)
  const delivery = subtotal > 0 ? 60 : 0
  const filtered = useMemo(() => menuItems.filter(item =>
    (category === 'All' || item.category === category) &&
    `${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase())
  ), [category, query])

  const submitOrder = (event) => {
    event.preventDefault()
    if (!count) return
    setOrderDone(true)
    setCart({})
    localStorage.removeItem('habesha-cart')
    setCheckoutOpen(false)
    setCartOpen(false)
  }

  return (
    <div className="app-shell">
      <div className="announcement"><Sparkles size={14} /> A little taste of Ethiopia, delivered with love <span>•</span> Freshly prepared daily</div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Habesha Bites home">
          <span className="brand-mark"><Utensils size={21} /></span>
          <span>habesha<span className="brand-accent">bites</span><small>FOOD · CULTURE · COMMUNITY</small></span>
        </a>
        <nav className={mobileNav ? 'main-nav nav-open' : 'main-nav'}>
          <a href="#home" onClick={() => setMobileNav(false)}>Home</a>
          <a href="#menu" onClick={() => setMobileNav(false)}>Our menu</a>
          <a href="#story" onClick={() => setMobileNav(false)}>Our story</a>
        </nav>
        <div className="header-actions">
          <button className="icon-btn mobile-menu" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle menu">{mobileNav ? <X /> : <Menu />}</button>
          <button className="cart-button" onClick={() => setCartOpen(true)}><ShoppingBag size={17} /> <span>My order</span><b>{count}</b></button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span /> THE HEART OF ETHIOPIAN FLAVOUR</div>
            <h1>Good food.<br /><em>Good people.</em><br />Great moments.</h1>
            <p>Gather around something delicious. Discover the warmth, colour and unforgettable flavours of Ethiopia.</p>
            <div className="hero-buttons">
              <a className="primary-btn" href="#menu">Explore our menu <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#story">Our story <ArrowRight size={16} /></a>
            </div>
            <div className="hero-proof"><div className="avatar-stack"><span>H</span><span>B</span><span>✦</span></div><div><div className="stars">★★★★★</div><small>Loved for flavour, shared with joy</small></div></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo" />
            <div className="photo-label"><span className="label-icon"><ChefHat size={18} /></span><span><b>Made with tradition</b><small>Served with a modern touch</small></span></div>
            <div className="hero-stamp"><span>AUTHENTIC</span><b>HB</b><span>ETHIOPIAN FLAVOUR</span></div>
          </div>
          <div className="hero-bottom"><span>01 / 03</span><span className="hero-line" /><span>MADE TO BE SHARED</span></div>
        </section>

        <section className="benefits">
          <div><span><Leaf /></span><p><b>Fresh ingredients</b><small>Quality in every bite</small></p></div>
          <div><span><ChefHat /></span><p><b>Made with care</b><small>Recipes with a story</small></p></div>
          <div><span><Truck /></span><p><b>At your doorstep</b><small>Easy, reliable delivery</small></p></div>
          <div><span><Clock3 /></span><p><b>Ready when you are</b><small>Order in a few clicks</small></p></div>
        </section>

        <section className="menu-section section-wrap" id="menu">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> A MENU TO REMEMBER</div><h2>Find your <em>favourite.</em></h2><p>From comforting classics to fresh new favourites, there's something for every craving.</p></div>
            <div className="menu-note"><span>✳</span> A GOOD MEAL<br />BRINGS US TOGETHER</div>
          </div>
          <div className="menu-tools">
            <div className="category-list">{categories.map(cat => <button key={cat} className={category === cat ? 'category active' : 'category'} onClick={() => setCategory(cat)}>{cat}</button>)}</div>
            <label className="search-box"><Search size={17} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search the menu..." /><kbd>⌘ K</kbd></label>
          </div>
          <div className="food-grid">
            {filtered.map((item, index) => <article className="food-card" key={item.id}>
              <div className="food-image-wrap"><img src={item.image} alt={item.name} loading="lazy" /><span className="food-tag">{item.tag}</span><button className={favorites.includes(item.id) ? 'favorite is-fav' : 'favorite'} onClick={() => setFavorites(favorites.includes(item.id) ? favorites.filter(id => id !== item.id) : [...favorites, item.id])} aria-label="Toggle favourite"><Heart size={17} fill={favorites.includes(item.id) ? 'currentColor' : 'none'} /></button></div>
              <div className="food-info"><div className="food-category">{item.category}</div><div className="food-title-row"><h3>{item.name}</h3><b>{money(item.price)}</b></div><p>{item.description}</p><button className="add-btn" onClick={() => add(item.id)}>{cart[item.id] ? <><Check size={15} /> Added · {cart[item.id]}</> : <><Plus size={15} /> Add to order</>}</button></div>
            </article>)}
          </div>
          {filtered.length === 0 && <div className="no-results"><Search size={24} /><h3>No dishes found</h3><p>Try another search or category.</p><button onClick={() => { setQuery(''); setCategory('All') }}>Clear filters</button></div>}
        </section>

        <section className="story-section" id="story">
          <div className="story-image"><img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=85" alt="A colourful table of fresh food" /></div>
          <div className="story-copy"><div className="eyebrow"><span /> MORE THAN A MEAL</div><h2>Rooted in culture.<br /><em>Made for today.</em></h2><p>At Habesha Bites, every dish is an invitation to slow down, share a story and enjoy the flavours that bring us together. We honour the familiar while making every visit feel fresh.</p><a className="text-link" href="#menu">Taste the tradition <ArrowRight size={16} /></a><div className="story-sign">With warmth, <b>Habesha Bites.</b></div></div>
        </section>

        <section className="closing-cta"><div><span>YOUR TABLE IS WAITING</span><h2>Something delicious<br />is just a few clicks away.</h2></div><a className="light-btn" href="#menu">Order something lovely <ArrowUpRight size={17} /></a></section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Utensils size={20} /></span><span>habesha<span className="brand-accent">bites</span><small>FOOD · CULTURE · COMMUNITY</small></span></a><p>Good food. Good people. Great moments.</p><span>© 2026 Habesha Bites. Made with care.</span></footer>

      {cartOpen && <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setCartOpen(false)}><aside className="drawer"><div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>Your order <span>({count})</span></h2></div><button className="icon-btn" onClick={() => setCartOpen(false)}><X /></button></div>
        {cartItems.length ? <><div className="drawer-items">{cartItems.map(item => <div className="drawer-item" key={item.id}><img src={item.image} alt="" /><div className="drawer-item-info"><b>{item.name}</b><small>{money(item.price)}</small><div className="quantity"><button onClick={() => change(item.id, -1)}><Minus size={13} /></button><span>{cart[item.id]}</span><button onClick={() => change(item.id, 1)}><Plus size={13} /></button></div></div><b>{money(item.price * cart[item.id])}</b></div>)}</div>
          <div className="bill"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><div><span>Delivery</span><b>{money(delivery)}</b></div><div className="bill-total"><span>Total</span><b>{money(subtotal + delivery)}</b></div></div><button className="primary-btn full-btn" onClick={() => { setCartOpen(false); setCheckoutOpen(true) }}>Continue to checkout <ArrowRight size={17} /></button></> : <div className="empty-cart"><ShoppingBag size={38} /><h3>Your bag is waiting</h3><p>Add something delicious from our menu.</p><button className="primary-btn" onClick={() => setCartOpen(false)}>Explore menu</button></div>}
      </aside></div>}

      {checkoutOpen && <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setCheckoutOpen(false)}><section className="checkout-modal"><div className="drawer-head"><div><span className="eyebrow">ALMOST THERE</span><h2>Delivery details</h2></div><button className="icon-btn" onClick={() => setCheckoutOpen(false)}><X /></button></div><form onSubmit={submitOrder}><label>Your name<input required value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} placeholder="Enter your name" /></label><label>Phone number<input required type="tel" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} placeholder="+251 ..." /></label><label>Delivery address<textarea required value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })} placeholder="Street, area, building..." rows="2" /></label><label>Order note <span className="optional">(optional)</span><textarea value={customer.note} onChange={e => setCustomer({ ...customer, note: e.target.value })} placeholder="Any special instructions?" rows="2" /></label><div className="checkout-total"><span>Total to pay</span><b>{money(subtotal + delivery)}</b></div><p className="demo-note">Demo checkout — no payment is collected and no real order is sent.</p><button className="primary-btn full-btn" type="submit">Place demo order <ArrowRight size={17} /></button></form></section></div>}

      {orderDone && <div className="overlay"><section className="success-modal"><span className="success-icon"><Check size={30} /></span><div className="eyebrow">ORDER RECEIVED</div><h2>Thank you, {customer.name || 'friend'}!</h2><p>Your demo order has been placed successfully. This is a front-end portfolio project, so no restaurant has received the order.</p><button className="primary-btn" onClick={() => { setOrderDone(false); setCustomer({ name: '', phone: '', address: '', note: '' }) }}>Back to Habesha Bites <ArrowRight size={17} /></button></section></div>}
    </div>
  )
}

export default App