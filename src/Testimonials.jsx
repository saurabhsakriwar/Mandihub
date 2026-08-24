import './Testimonials.css'
import { useEffect, useRef, useState } from 'react'

const testimonials = [
  {
    name: 'Ramesh Agarwal',
    role: 'Footwear Retailer, Agra',
    avatar: '🧑‍💼',
    stars: 5,
    text: 'Mandi completely changed how I source footwear. Earlier I spent 2 days every month visiting Sadar Bazaar. Now I reorder in 30 seconds from my phone. And the credit line means I can stock for the season without draining my capital.',
    tag: 'Retailer',
    color: '#6C5CE7',
  },
  {
    name: 'Priya Sharma',
    role: 'Instagram Reseller, Delhi',
    avatar: '👩‍💼',
    stars: 5,
    text: 'I sell Mandi products through my Instagram shop. The pricing is unreal — I buy at ₹85 and sell at ₹300. My customers are happy, I make a 60% margin, and everything ships within 48 hours. Best business decision I made.',
    tag: 'Reseller',
    color: '#FF6A00',
  },
  {
    name: 'Kavita Nair',
    role: 'Customer, Mumbai',
    avatar: '👩',
    stars: 5,
    text: 'Ordered for the first time skeptically because the prices seemed "too good". But the clogs I got are fantastic quality. Better than what I bought from Myntra at twice the price! Already ordered 3 pairs for family.',
    tag: 'Customer',
    color: '#22C55E',
  },
  {
    name: 'Suresh Kumar',
    role: 'Shop Owner, Jaipur',
    avatar: '🧑',
    stars: 5,
    text: 'The credit feature is a game changer. My festive season order was ₹45,000 which I could not afford upfront. Mandi gave me 60-day terms and I sold everything within 3 weeks. Paid back early with zero stress.',
    tag: 'Retailer',
    color: '#6C5CE7',
  },
  {
    name: 'Anjali Desai',
    role: 'Customer, Pune',
    avatar: '👧',
    stars: 5,
    text: 'The buy 2 get 1 free deal is honestly amazing. I bought 6 pairs for my whole family for ₹1,200 total. Each pair fits perfectly and the delivery was 2 days. Will never shop from expensive platforms again.',
    tag: 'Customer',
    color: '#22C55E',
  },
  {
    name: 'Vikas Mehta',
    role: 'Wholesale Trader, Surat',
    avatar: '👨‍💼',
    stars: 5,
    text: 'I was skeptical about online B2B platforms after bad experiences with IndiaMART. But Mandi is different — the catalog is curated, pricing is transparent, and the quality is consistent batch after batch. Switched 80% of my sourcing here.',
    tag: 'Retailer',
    color: '#FF6A00',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const intervalRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive(a => (a + 1) % testimonials.length)
    }, 4500)
    return () => clearInterval(intervalRef.current)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.fade-in').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const goTo = (i) => {
    setActive(i)
    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => setActive(a => (a + 1) % testimonials.length), 4500)
  }

  return (
    <section className="testimonials" ref={sectionRef}>
      <div className="testimonials__bg">
        <div className="t-orb t-orb-1" />
        <div className="t-orb t-orb-2" />
      </div>

      <div className="container">
        <div className="testimonials__header fade-in">
          <div className="section-label text-orange">❤️ Loved By</div>
          <h2 className="section-title text-white">
            Real Stories from
            <span className="grad-text"> Real People</span>
          </h2>
        </div>

        {/* Main testimonial */}
        <div className="testimonials__main fade-in fade-in-delay-1">
          <div className="testimonial-featured">
            <div className="t-quote">"</div>
            <p className="t-text">{testimonials[active].text}</p>
            <div className="t-author">
              <div className="t-avatar" style={{background: testimonials[active].color + '22'}}>
                {testimonials[active].avatar}
              </div>
              <div>
                <div className="t-name">{testimonials[active].name}</div>
                <div className="t-role">{testimonials[active].role}</div>
              </div>
              <div className="t-tag" style={{color: testimonials[active].color, background: testimonials[active].color + '22'}}>
                {testimonials[active].tag}
              </div>
            </div>
            <div className="t-stars">
              {'★'.repeat(testimonials[active].stars)}
            </div>
          </div>

          {/* Dots */}
          <div className="t-dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`t-dot ${i === active ? 'active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Side cards */}
        <div className="testimonials__grid fade-in fade-in-delay-2">
          {testimonials.slice(0, 3).map((t, i) => (
            <div
              key={i}
              className={`t-card ${i === active % 3 ? 'highlight' : ''}`}
              onClick={() => goTo(i)}
              style={i === active % 3 ? {borderColor: t.color + '66'} : {}}
            >
              <div className="t-card-stars">{'★'.repeat(t.stars)}</div>
              <p className="t-card-text">"{t.text.slice(0, 100)}..."</p>
              <div className="t-card-author">
                <span className="t-card-avatar">{t.avatar}</span>
                <div>
                  <div className="t-card-name">{t.name}</div>
                  <div className="t-card-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
