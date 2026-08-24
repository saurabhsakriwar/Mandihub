import { useState, useEffect } from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import TrustBar from './TrustBar'
import Products from './Products'
import CreditSection from './CreditSection'
import Testimonials from './Testimonials'
import CTA from './CTA'
import Footer from './Footer'
import './App.css'

export default function App() {
  const [mode, setMode] = useState('retailer') // 'retailer' | 'customer'
  const [showModeModal, setShowModeModal] = useState(true)
  const [toastVisible, setToastVisible] = useState(false)
  const [toastMode, setToastMode] = useState('retailer')

  // Handle mode change with toast notification
  const handleModeChange = (newMode) => {
    if (newMode === mode) return
    setToastMode(newMode)
    setMode(newMode)
    window.scrollTo({ top: 0, behavior: 'smooth' })

    // Show toast
    setToastVisible(true)
    const timer = setTimeout(() => setToastVisible(false), 2500)
    return () => clearTimeout(timer)
  }

  // Close modal and select mode
  const selectMode = (m) => {
    setMode(m)
    setShowModeModal(false)
  }

  return (
    <div className={`app app--${mode}`}>

      {/* ── Mode Selection Modal ── */}
      {showModeModal && (
        <div
          className="mode-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Select your experience mode"
        >
          <div className="mode-modal">
            {/* Brand mark */}
            <div className="mode-modal-logo">
              <div className="mode-modal-brand-mark">
                <div className="mode-modal-brand-icon" aria-hidden="true">M</div>
              </div>
              <div>
                <div className="mode-modal-brand">Mandi</div>
                <div className="mode-modal-sub">Buy Smarter. Sell Faster.</div>
              </div>
            </div>

            <h2 className="mode-modal-title">Welcome! Who are you?</h2>
            <p className="mode-modal-desc">Choose your experience. You can switch anytime.</p>

            <div className="mode-modal-cards">
              <button
                id="select-retailer"
                className="mode-modal-card mode-modal-card--retailer"
                onClick={() => selectMode('retailer')}
                aria-label="Select Retailer mode"
              >
                <span className="mmc-icon" aria-hidden="true">🏪</span>
                <div className="mmc-title">I'm a Retailer</div>
                <div className="mmc-desc">Source footwear in bulk at factory prices with credit</div>
                <div className="mmc-tag">B2B · Bulk Orders · Credit</div>
              </button>

              <button
                id="select-customer"
                className="mode-modal-card mode-modal-card--customer"
                onClick={() => selectMode('customer')}
                aria-label="Select Customer mode"
              >
                <span className="mmc-icon" aria-hidden="true">🛍️</span>
                <div className="mmc-title">I'm a Customer</div>
                <div className="mmc-desc">Shop trending footwear at unbeatable prices</div>
                <div className="mmc-tag">B2C · Great Deals · Fast Delivery</div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Mode Change Toast ── */}
      <div
        className={`mode-toast mode-toast--${toastMode}`}
        style={{
          transform: toastVisible ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(80px)',
          opacity: toastVisible ? 1 : 0,
        }}
        role="status"
        aria-live="polite"
      >
        {toastMode === 'retailer' ? '🏪 Retailer Mode Active' : '🛍️ Customer Mode Active'}
      </div>

      {/* ── Navbar ── */}
      <Navbar mode={mode} setMode={handleModeChange} />

      {/* ── Main Content ── */}
      <main id="main-content">
        <Hero mode={mode} />
        <TrustBar />
        <Products mode={mode} />
        <CreditSection mode={mode} />
        <Testimonials />
        <CTA mode={mode} />
      </main>

      <Footer />

      {/* ── Floating WhatsApp ── */}
      <a
        href="https://wa.me/919876543210"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        id="whatsapp-float"
      >
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="16" cy="16" r="16" fill="#25D366" />
          <path d="M23.5 8.5C21.5 6.5 18.8 5.3 16 5.3C10.2 5.3 5.5 10 5.5 15.8C5.5 17.7 6 19.5 7 21.1L5.3 26.7L11 25.1C12.5 26 14.2 26.5 16 26.5C21.8 26.5 26.5 21.8 26.5 16C26.5 13.2 25.4 10.5 23.5 8.5ZM16 24.7C14.4 24.7 12.9 24.3 11.5 23.5L11.2 23.3L7.8 24.2L8.7 20.9L8.5 20.6C7.6 19.1 7.2 17.5 7.2 15.8C7.2 11 11.2 7.1 16 7.1C18.3 7.1 20.4 8 22 9.6C23.6 11.2 24.5 13.3 24.5 15.6C24.7 20.6 20.7 24.7 16 24.7ZM20.7 18.1C20.5 18 19.5 17.5 19.3 17.4C19.1 17.3 18.9 17.3 18.8 17.5C18.6 17.7 18.2 18.2 18.1 18.4C18 18.5 17.8 18.6 17.6 18.5C17.4 18.4 16.8 18.2 16 17.5C15.4 17 15 16.2 14.8 16C14.7 15.8 14.8 15.7 14.9 15.6L15.2 15.3C15.3 15.2 15.3 15 15.4 14.9C15.5 14.8 15.5 14.6 15.4 14.5C15.3 14.4 14.9 13.4 14.7 13C14.5 12.6 14.3 12.7 14.2 12.7C14.1 12.7 13.9 12.7 13.7 12.7C13.5 12.7 13.2 12.8 13 13C12.8 13.2 12.2 13.8 12.2 14.8C12.2 15.8 13 16.8 13.1 16.9C13.2 17 14.9 19.6 17.5 20.5C19.3 21.1 20 21 20.5 20.9C21.2 20.7 22.1 20.1 22.3 19.5C22.5 18.9 22.5 18.4 22.4 18.3C22.3 18.2 21.1 18 20.7 18.1Z" fill="white" />
        </svg>
        <span className="whatsapp-label">WhatsApp</span>
      </a>
    </div>
  )
}
