import './CTA.css'

export default function CTA({ mode }) {
  const isRetailer = mode === 'retailer'

  return (
    <section className="cta-section" id="get-started" aria-label="Get started section">
      {/* Background decorations */}
      <div className="cta-bg" aria-hidden="true">
        <div className="cta-orb cta-orb-1" />
        <div className="cta-orb cta-orb-2" />
        <div className="cta-grid" />
      </div>

      <div className="container">
        <div className="cta-inner">
          {/* Logo mark */}
          <div className="cta-logo-mark" aria-hidden="true">
            <div className="cta-logo-icon">M</div>
            <span className="cta-logo-word">Mandi</span>
          </div>

          <h2 className="cta-title">
            {isRetailer
              ? 'Ready to Source Smarter?'
              : 'Ready to Step Into Style?'}
          </h2>
          <p className="cta-subtitle">
            {isRetailer
              ? 'Join 10,000+ retailers already sourcing factory-direct footwear with credit. Get started in under 2 minutes.'
              : 'Join thousands of smart shoppers getting the best footwear deals delivered to their door.'}
          </p>

          {/* Phone input form */}
          <form className="cta-form" onSubmit={e => e.preventDefault()} role="form" aria-label="Registration form">
            <input
              type="tel"
              placeholder="Enter your phone number"
              className="cta-input"
              maxLength={10}
              pattern="[0-9]{10}"
              id="cta-phone"
              aria-label="Phone number"
            />
            <button type="submit" id="cta-submit" className="btn btn-primary btn-lg">
              {isRetailer ? 'Get Started Free →' : 'Shop Now →'}
            </button>
          </form>

          <p className="cta-footnote">
            No credit card required · OTP verification · Takes 2 minutes
          </p>

          {/* Feature pills */}
          <div className="cta-pills" role="list" aria-label="Key features">
            {(isRetailer
              ? ['✅ Factory-direct pricing', '💳 Credit up to ₹3L', '📦 50+ pair MOQ', '⚡ 48h delivery', '🔒 Secure & regulated']
              : ['✅ Lowest prices', '🎉 Daily deals', '🚚 2-day delivery', '↩️ Easy returns', '💳 Easy pay options']
            ).map((pill, i) => (
              <span key={i} className="cta-pill" role="listitem">{pill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
