import './Products.css'
import { useEffect, useRef, useState } from 'react'

const categories = ['All', 'Clogs', 'Sandals', 'Sliders', 'Flip Flops', 'Sports']

const products = [
  { id: 1, name: 'Clog Classic', category: 'Clogs', emoji: '👟', retailPrice: '₹85', custPrice: '₹299', origPrice: '₹499', badge: '🔥 Trending', color: '#FF6A00', rating: 4.8, reviews: 2341, moq: 50 },
  { id: 2, name: 'Cloud Slider', category: 'Sliders', emoji: '🥿', retailPrice: '₹75', custPrice: '₹249', origPrice: '₹399', badge: '⚡ Best Value', color: '#6C5CE7', rating: 4.7, reviews: 1892, moq: 100 },
  { id: 3, name: 'Beach Flip', category: 'Flip Flops', emoji: '👡', retailPrice: '₹60', custPrice: '₹199', origPrice: '₹349', badge: '🌊 Summer Hit', color: '#22C55E', rating: 4.5, reviews: 3102, moq: 100 },
  { id: 4, name: 'Sport Runner', category: 'Sports', emoji: '👟', retailPrice: '₹95', custPrice: '₹349', origPrice: '₹699', badge: '🏃 New Arrival', color: '#0D187A', rating: 4.9, reviews: 876, moq: 50 },
  { id: 5, name: 'Luxe Sandal', category: 'Sandals', emoji: '👡', retailPrice: '₹90', custPrice: '₹329', origPrice: '₹549', badge: '💎 Premium', color: '#FFC107', rating: 4.6, reviews: 1234, moq: 50 },
  { id: 6, name: 'Kids Clog', category: 'Clogs', emoji: '🐣', retailPrice: '₹70', custPrice: '₹229', origPrice: '₹399', badge: '👶 Kids Fav', color: '#FF6A00', rating: 4.8, reviews: 2100, moq: 100 },
]

export default function Products({ mode }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [wishlist, setWishlist] = useState([])
  const sectionRef = useRef(null)

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory)

  const toggleWish = (id) => {
    setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id])
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.1 }
    )
    const items = sectionRef.current?.querySelectorAll('.fade-in')
    items?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [activeCategory])

  return (
    <section className="products" id="products" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="products__header fade-in">
          <div className="section-label text-orange">Our Catalog</div>
          <h2 className="section-title">
            Trending Footwear,
            <span className="grad-text"> Factory Prices</span>
          </h2>
          <p className="section-subtitle">
            {mode === 'retailer'
              ? 'Order 50–250+ pairs at wholesale prices. Refresh your catalog every season.'
              : 'Curated styles updated weekly. Always affordable, always on-trend.'}
          </p>
        </div>

        {/* Category Filter */}
        <div className="category-filter fade-in fade-in-delay-1">
          {categories.map(c => (
            <button
              key={c}
              className={`category-btn ${activeCategory === c ? 'active' : ''}`}
              onClick={() => setActiveCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="products__grid">
          {filtered.map((p, i) => (
            <div key={p.id} className={`product-card fade-in fade-in-delay-${(i % 4) + 1}`}>
              {/* Badge */}
              <div className="product-badge" style={{background: p.color + '22', color: p.color, border: `1px solid ${p.color}44`}}>
                {p.badge}
              </div>

              {/* Wishlist */}
              <button
                className={`wishlist-btn ${wishlist.includes(p.id) ? 'active' : ''}`}
                onClick={() => toggleWish(p.id)}
                aria-label="Add to wishlist"
              >
                {wishlist.includes(p.id) ? '❤️' : '🤍'}
              </button>

              {/* Image Area */}
              <div className="product-img" style={{background: `${p.color}15`}}>
                <span className="product-emoji">{p.emoji}</span>
                <div className="product-glow" style={{background: p.color}} />
              </div>

              {/* Info */}
              <div className="product-info">
                <div className="product-category">{p.category}</div>
                <div className="product-name">{p.name}</div>

                {/* Rating */}
                <div className="product-rating">
                  <span className="stars">{'★'.repeat(Math.floor(p.rating))}{'☆'.repeat(5 - Math.floor(p.rating))}</span>
                  <span className="rating-val">{p.rating}</span>
                  <span className="rating-count">({p.reviews.toLocaleString()})</span>
                </div>

                {/* Price */}
                <div className="product-price">
                  {mode === 'retailer' ? (
                    <>
                      <span className="price-main">{p.retailPrice}<small>/pair</small></span>
                      <span className="moq-badge">MOQ {p.moq} pairs</span>
                    </>
                  ) : (
                    <>
                      <span className="price-main">{p.custPrice}</span>
                      <span className="price-orig">{p.origPrice}</span>
                      <span className="price-discount">
                        {Math.round((1 - parseInt(p.custPrice.replace('₹','')) / parseInt(p.origPrice.replace('₹',''))) * 100)}% OFF
                      </span>
                    </>
                  )}
                </div>

                {/* CTA */}
                <button className="product-cta" style={{background: `linear-gradient(135deg, ${p.color}, ${p.color}cc)`}}>
                  {mode === 'retailer' ? '📦 Bulk Order' : '🛒 Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load more */}
        <div className="products__footer fade-in">
          <button className="btn btn-outline-orange btn-lg">
            View Full Catalog ({mode === 'retailer' ? '200+ SKUs' : '150+ Styles'}) →
          </button>
        </div>
      </div>
    </section>
  )
}
