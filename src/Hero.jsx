import './Hero.css'
import { useEffect, useRef } from 'react'

const retailerStats = [
  { value: '₹75', label: 'Per pair bulk' },
  { value: '90-day', label: 'Credit terms' },
  { value: '50+', label: 'Min. pairs MOQ' },
]

const customerStats = [
  { value: '₹199', label: 'Starting price' },
  { value: 'B2G1', label: 'Best deals' },
  { value: '2-Day', label: 'Fast delivery' },
]

const floatingCards = {
  retailer: [
    { icon: '💳', title: 'Credit Approved', sub: '₹2,45,000 limit', color: 'green', pos: 'top-right' },
    { icon: '📦', title: 'Bulk Order Placed', sub: '200 pairs · Crocs Style', color: 'orange', pos: 'bottom-left' },
    { icon: '⚡', title: 'Reorder in 1-tap', sub: 'Last order repeated', color: 'purple', pos: 'bottom-right' },
  ],
  customer: [
    { icon: '🎉', title: 'Buy 2 Get 1 Free', sub: 'Limited time offer', color: 'red', pos: 'top-right' },
    { icon: '🚚', title: 'Out for Delivery', sub: 'Arriving today!', color: 'green', pos: 'bottom-left' },
    { icon: '⭐', title: '4.8 Stars', sub: '12,000+ reviews', color: 'orange', pos: 'bottom-right' },
  ],
}

export default function Hero({ mode }) {
  const isRetailer = mode === 'retailer'
  const cards = floatingCards[mode]
  const stats = isRetailer ? retailerStats : customerStats
  const heroRef = useRef(null)

  // Parallax mouse tracking on orbs
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const onMove = (e) => {
      const { left, top, width, height } = hero.getBoundingClientRect()
      const x = (e.clientX - left) / width - 0.5
      const y = (e.clientY - top) / height - 0.5
      const orbs = hero.querySelectorAll('.orb')
      orbs.forEach((orb, i) => {
        const speed = (i + 1) * 18
        orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`
      })
    }
    hero.addEventListener('mousemove', onMove)
    return () => hero.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section className={`hero hero--${mode}`} ref={heroRef} id="hero" aria-label="Hero section">
      {/* Animated background */}
      <div className="hero__bg" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__inner">
        {/* ── Left: Content ── */}
        <div className="hero__content">
          <div className={`badge ${isRetailer ? 'badge-blue' : 'badge-red'} hero__badge`}>
            {isRetailer ? '🏪 For Footwear Retailers' : '🛍️ For Smart Shoppers'}
          </div>

          <h1 className="hero__title">
            {isRetailer ? (
              <>
                Source Footwear at
                <span className="grad-text"> Factory Prices.</span>
                <br />
                <span className="hero__title-accent">Grow with Credit.</span>
              </>
            ) : (
              <>
                Trendy Footwear,
                <span className="grad-text"> Unbeatable Deals.</span>
                <br />
                <span className="hero__title-accent">Delivered Fast.</span>
              </>
            )}
          </h1>

          <p className="hero__subtitle">
            {isRetailer
              ? 'Mandi connects retailers directly to factories. Order 50–250+ pairs at ₹75–100/pair, get 30–90 day credit, and restock trending footwear in one tap.'
              : 'Shop factory-direct clogs, sandals & trending footwear at prices you\'ll love. Bundles, deals, and hassle-free delivery across India.'}
          </p>

          <div className="hero__cta">
            <a href="#get-started" id="hero-cta-primary" className="btn btn-primary btn-xl">
              {isRetailer ? '🏪 Start Sourcing' : '🛍️ Shop Now'} →
            </a>
            <a href={isRetailer ? '#credit' : '#products'} id="hero-cta-secondary" className="btn btn-secondary btn-xl">
              {isRetailer ? 'See Credit Terms' : 'View Deals'}
            </a>
          </div>

          {/* Stats row */}
          <div className="hero__stats" role="list" aria-label="Key statistics">
            {stats.map((s, i) => (
              <div key={i} className="hero__stat" role="listitem">
                <span className="hero__stat-value">{s.value}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>

          {/* Trust row */}
          <div className="hero__trust">
            <div className="trust-avatars" aria-hidden="true">
              {['🧑‍💼', '👩‍💼', '🧑', '👨‍🦱', '👩'].map((e, i) => (
                <span key={i} className="trust-avatar">{e}</span>
              ))}
            </div>
            <span className="trust-text">
              Trusted by <strong>10,000+ retailers</strong> across India
            </span>
          </div>
        </div>

        {/* ── Right: Visual ── */}
        <div className="hero__visual" aria-hidden="true">
          {/* Phone mockup */}
          <div className="phone-mockup">
            <div className="phone-screen">
              {isRetailer ? <RetailerScreen /> : <CustomerScreen />}
            </div>
          </div>

          {/* Floating notification cards */}
          {cards.map((card, i) => (
            <div key={i} className={`float-card float-card--${card.pos} float-card--${card.color}`}>
              <span className="float-card__icon">{card.icon}</span>
              <div>
                <div className="float-card__title">{card.title}</div>
                <div className="float-card__sub">{card.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave transition */}
      <div className="hero__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,40 Q360,80 720,40 Q1080,0 1440,40 L1440,80 L0,80 Z" fill="#F8FAFC" />
        </svg>
      </div>
    </section>
  )
}

function RetailerScreen() {
  return (
    <div className="app-screen retailer-screen">
      <div className="app-header">
        <span className="app-greeting">Hello, Ramesh Stores 👋</span>
        <span className="app-notif">🔔</span>
      </div>
      <div className="credit-card">
        <div className="credit-label">Available Credit</div>
        <div className="credit-amount">₹2,45,000</div>
        <div className="credit-bar">
          <div className="credit-bar-fill" style={{ width: '72%' }} />
        </div>
        <div className="credit-limit">Credit Limit: ₹3,00,000</div>
      </div>
      <div className="quick-actions">
        {[['📦', 'Order'], ['📋', 'My Orders'], ['💳', 'Payments'], ['📊', 'Credit']].map(([icon, label]) => (
          <div key={label} className="qa-item">
            <span>{icon}</span>
            <small>{label}</small>
          </div>
        ))}
      </div>
      <div className="app-section-title">Top Categories</div>
      <div className="category-chips">
        {['Clogs', 'Sandals', 'Sliders', 'Flip Flops'].map(c => (
          <div key={c} className="cat-chip">{c}</div>
        ))}
      </div>
      <div className="product-row">
        {[
          { name: 'Clog Mandi', price: '₹85', pairs: '100 pairs' },
          { name: 'Slider Ultra', price: '₹95', pairs: '50 pairs' }
        ].map(p => (
          <div key={p.name} className="mini-product">
            <div className="mini-product-img">👟</div>
            <div className="mini-product-name">{p.name}</div>
            <div className="mini-product-price">{p.price}/pair</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function CustomerScreen() {
  return (
    <div className="app-screen customer-screen">
      <div className="app-header">
        <span className="app-greeting">Hi, Priya! 👋</span>
        <span className="app-notif">❤️</span>
      </div>
      <div className="customer-hero-banner">
        <div className="banner-text">
          Step Into<br />
          <strong>Great Deals</strong>
        </div>
        <div className="banner-cta">Shop Now →</div>
        <div className="banner-img">👟</div>
      </div>
      <div className="offer-chips">
        <div className="offer-chip offer-chip--orange">Buy 2<br />Get 1<br />Free</div>
        <div className="offer-chip offer-chip--navy">Up to<br /><strong>50%</strong><br />Off</div>
      </div>
      <div className="app-section-title">Top Picks</div>
      <div className="customer-products">
        {[
          { name: 'Clog Classic', price: '₹299', emoji: '👟' },
          { name: 'Cloud Slides', price: '₹249', emoji: '🥿' },
          { name: 'Sport Flip', price: '₹199', emoji: '👡' }
        ].map(p => (
          <div key={p.name} className="cp-item">
            <div className="cp-emoji">{p.emoji}</div>
            <div className="cp-name">{p.name}</div>
            <div className="cp-price">{p.price}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
