import './TrustBar.css'

const stats = [
  { icon: '🏪', value: '10K+', label: 'Retailers Trust Us' },
  { icon: '📦', value: '1M+', label: 'Orders Delivered' },
  { icon: '🏙️', value: '500+', label: 'Cities Covered' },
  { icon: '⚡', value: '24/7', label: 'Support' },
  { icon: '🏭', value: '50+', label: 'Factory Partners' },
  { icon: '⭐', value: '4.8', label: 'Average Rating' },
]

const brands = ['Agra Factory Direct','Delhi NCR Cluster','Kanpur Leather Hub','Bahadurgarh Exports','Surat Sole Co.','Mumbai Trend Hub']

export default function TrustBar() {
  return (
    <section className="trust-bar">
      {/* Stats row */}
      <div className="container">
        <div className="trust-stats">
          {stats.map((s, i) => (
            <div className="trust-stat" key={i}>
              <span className="trust-stat-icon">{s.icon}</span>
              <span className="trust-stat-value">{s.value}</span>
              <span className="trust-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scrolling factory logos */}
      <div className="partners-marquee">
        <div className="marquee-track">
          {[...brands, ...brands].map((b, i) => (
            <div key={i} className="partner-item">
              <span className="partner-dot" />
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
