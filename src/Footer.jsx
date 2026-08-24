import './Footer.css'

const links = {
  Platform: ['Products', 'For Retailers', 'For Customers', 'Credit', 'Deals & Offers'],
  Company: ['About Mandi', 'How it Works', 'Factory Partners', 'Press Kit', 'Careers'],
  Support: ['Help Center', 'Returns Policy', 'Track Order', 'Contact Us', 'WhatsApp Support'],
  Legal: ['Privacy Policy', 'Terms of Service', 'GST & Invoicing', 'Grievance Officer', 'RBI Compliance'],
}

const socials = [
  { name: 'Instagram', icon: '📸', href: '#' },
  { name: 'WhatsApp', icon: '💬', href: '#' },
  { name: 'YouTube', icon: '▶️', href: '#' },
  { name: 'LinkedIn', icon: '💼', href: '#' },
]

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__top">
          {/* Brand column */}
          <div className="footer__brand">
            <div className="footer-logo-mark">
              <div className="footer-logo-icon" aria-hidden="true">M</div>
              <span className="footer-logo-word">Mandi</span>
            </div>
            <p className="footer__tagline">
              India's factory-direct footwear commerce platform. Empowering retailers and delighting customers across 500+ cities.
            </p>
            <div className="footer__socials" role="list" aria-label="Social media links">
              {socials.map(s => (
                <a key={s.name} href={s.href} className="social-btn" aria-label={s.name} role="listitem">
                  <span aria-hidden="true">{s.icon}</span>
                </a>
              ))}
            </div>
            <div className="footer__contact">
              <span>📧 hello@mandi.com</span>
              <span>💬 +91 98765 43210</span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section} className="footer__col">
              <h4 className="footer__col-title">{section}</h4>
              <ul role="list">
                {items.map(item => (
                  <li key={item} role="listitem">
                    <a href="#" className="footer__link">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <div className="footer__legal-info">
            <span>🏦 Credit facilitated by licensed NBFC partners</span>
            <span>•</span>
            <span>📋 GST Reg: 07AABCM1234A1Z5</span>
            <span>•</span>
            <span>🛡️ Consumer Protection Act 2019 Compliant</span>
          </div>
          <div className="footer__divider" />
          <div className="footer__copyright">
            <span>© 2025 Mandi Commerce Pvt. Ltd. All rights reserved.</span>
            <div className="footer__payment-icons" role="list" aria-label="Accepted payment methods">
              {['UPI', 'Visa', 'MC', 'RuPay', 'COD'].map(p => (
                <span key={p} className="payment-chip" role="listitem">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
