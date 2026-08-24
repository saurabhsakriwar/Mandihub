import './CreditSection.css'
import { useEffect, useRef } from 'react'

const retailerFeatures = [
  { icon: '⚡', title: 'Instant Approval', desc: 'After 3 successful orders, get a credit line up to ₹3,00,000 in minutes.' },
  { icon: '📅', title: '30–90 Day Terms', desc: 'Choose your repayment window based on your sales cycle. No rigid EMI.' },
  { icon: '📊', title: 'Smart Credit Ledger', desc: 'See your utilization, due dates, and payment history in a clear dashboard.' },
  { icon: '🔒', title: 'Zero Hidden Fees', desc: 'Simple interest rate of 1.5–3% per month. No processing fee for first order.' },
  { icon: '📈', title: 'Growing Limits', desc: 'Pay on time and your limit grows automatically every 3 months.' },
  { icon: '🤝', title: 'NBFC Backed', desc: 'All credit is regulated and backed by licensed lending partners.' },
]

const steps = [
  { num: '01', title: 'Sign Up & Verify', desc: 'Register with your shop details and basic KYC documents.' },
  { num: '02', title: 'Place 3 Orders', desc: 'Complete your first 3 orders on COD or prepaid to build trust.' },
  { num: '03', title: 'Get Credit Line', desc: 'Unlock your credit limit and start buying now, paying later.' },
  { num: '04', title: 'Grow Your Business', desc: 'Order more, earn better limits, and scale your inventory.' },
]

export default function CreditSection({ mode }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.12 }
    )
    sectionRef.current?.querySelectorAll('.fade-in').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [mode])

  if (mode === 'customer') {
    return <CustomerBNPL sectionRef={sectionRef} />
  }

  return (
    <section className="credit" id="credit" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="credit__header fade-in">
          <div className="badge badge-purple section-label">💳 Retailer Credit</div>
          <h2 className="section-title">
            Working Capital That
            <span className="grad-text"> Works for You</span>
          </h2>
          <p className="section-subtitle">
            Stop letting cash flow stop your growth. Get credit lines built specifically for footwear retailers — flexible, fast, and fair.
          </p>
        </div>

        {/* Main Layout */}
        <div className="credit__layout">
          {/* Left: Credit Dashboard Mock */}
          <div className="credit__visual fade-in">
            <div className="credit-dashboard">
              <div className="cd-header">
                <span className="cd-title">Credit Dashboard</span>
                <span className="cd-status">✅ Active</span>
              </div>

              {/* Main credit card */}
              <div className="cd-card">
                <div className="cd-card-label">Available Credit</div>
                <div className="cd-card-amount">₹2,45,000</div>
                <div className="cd-card-bar">
                  <div className="cd-bar-fill" style={{width:'72%'}} />
                  <div className="cd-bar-label">
                    <span>Used ₹55,000</span>
                    <span>Limit ₹3,00,000</span>
                  </div>
                </div>
              </div>

              {/* Upcoming payments */}
              <div className="cd-section-title">Upcoming Payments</div>
              <div className="cd-payments">
                {[
                  {order:'Order #1024', amount:'₹18,500', due:'Due Jun 25', status:'due-soon'},
                  {order:'Order #1031', amount:'₹12,000', due:'Due Jul 10', status:'on-track'},
                  {order:'Order #1038', amount:'₹24,500', due:'Due Jul 20', status:'on-track'},
                ].map((p, i) => (
                  <div key={i} className={`cd-payment ${p.status}`}>
                    <div>
                      <div className="cd-payment-order">{p.order}</div>
                      <div className="cd-payment-due">{p.due}</div>
                    </div>
                    <div className="cd-payment-amount">{p.amount}</div>
                  </div>
                ))}
              </div>

              {/* Mini stats */}
              <div className="cd-mini-stats">
                <div className="cd-mini-stat">
                  <span>12</span>
                  <small>Orders on Credit</small>
                </div>
                <div className="cd-mini-stat">
                  <span>100%</span>
                  <small>On-Time Rate</small>
                </div>
                <div className="cd-mini-stat">
                  <span>+₹50K</span>
                  <small>Limit Increase</small>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Features */}
          <div className="credit__features">
            <div className="features-grid">
              {retailerFeatures.map((f, i) => (
                <div key={i} className={`feature-item fade-in fade-in-delay-${(i % 3) + 1}`}>
                  <div className="feature-icon">{f.icon}</div>
                  <div>
                    <div className="feature-title">{f.title}</div>
                    <div className="feature-desc">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* How it Works */}
        <div className="credit__steps fade-in">
          <h3 className="steps-title">How to Get Your Credit Line</h3>
          <div className="steps-grid">
            {steps.map((s, i) => (
              <div key={i} className="step-card">
                <div className="step-num">{s.num}</div>
                <div className="step-line" />
                <div className="step-title">{s.title}</div>
                <div className="step-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="credit__cta fade-in">
          <a href="#get-started" className="btn btn-primary btn-lg">Apply for Credit Line →</a>
          <span className="credit-cta-note">No credit score required for first application</span>
        </div>
      </div>
    </section>
  )
}

function CustomerBNPL({ sectionRef }) {
  const options = [
    { title: 'Pay Now', desc: 'Full payment via UPI, cards or wallets. Get 5% extra discount.', tag: 'Best Value', color: 'var(--green)', icon: '💚' },
    { title: 'Split in 2', desc: '50% now, 50% in 15 days. Zero interest on eligible orders.', tag: 'Popular', color: 'var(--orange)', icon: '⚡' },
    { title: 'Pay in 3', desc: 'Split across 3 months for orders above ₹500. Minimal fee.', tag: 'Flexible', color: 'var(--purple)', icon: '📅' },
  ]

  return (
    <section className="credit bnpl" id="credit" ref={sectionRef}>
      <div className="container">
        <div className="credit__header fade-in">
          <div className="badge badge-orange section-label">💳 Easy Payments</div>
          <h2 className="section-title">
            Pay Your Way,
            <span className="grad-text"> Shop More</span>
          </h2>
          <p className="section-subtitle">
            Flexible payment options so nothing stands between you and the footwear you love.
          </p>
        </div>
        <div className="bnpl-grid">
          {options.map((o, i) => (
            <div key={i} className={`bnpl-card fade-in fade-in-delay-${i + 1}`} style={{borderTop: `4px solid ${o.color}`}}>
              <div className="bnpl-icon">{o.icon}</div>
              <div className="bnpl-tag" style={{color: o.color, background: o.color + '15'}}>{o.tag}</div>
              <div className="bnpl-title">{o.title}</div>
              <div className="bnpl-desc">{o.desc}</div>
            </div>
          ))}
        </div>
        <div className="credit__cta fade-in">
          <a href="#products" className="btn btn-primary btn-lg">Shop Now with Easy Pay →</a>
        </div>
      </div>
    </section>
  )
}
