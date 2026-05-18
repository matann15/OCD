import React, { useState } from 'react'
import './App.css'

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Form is ready for email automation integration
    // Connect to your backend or email service here
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', phone: '', email: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">OCD Interior Design</h1>
          <p className="hero-subtitle">עיצוב פנים יוקרתי לבתיכם</p>
          <p className="hero-description">
            אנו משלבים אסתטיקה מודרנית עם פונקציונליות מעולה
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <h2>הקצת עלינו</h2>
          <p>
            בOCD Interior Design, אנחנו מאמינים שכל בית צריך לספר סיפור ייחודי. 
            אנחנו מתמחים בעיצוב פנים יוקרתי המשלב צבעים, טקסטורות וריהוט בהרמוניה מושלמת.
          </p>
          <p>
            הצוות שלנו עומד לעזור לך להפוך את הבית שלך למרחב שמשקף את האישיות שלך.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <h2>השירותים שלנו</h2>
          <div className="services-grid">
            <div className="service-card">
              <h3>עיצוב דירות</h3>
              <p>עיצוב מלא של דירתך מחדש</p>
            </div>
            <div className="service-card">
              <h3>עיצוב בתים</h3>
              <p>עיצוב יוקרתי למרחבים גדולים</p>
            </div>
            <div className="service-card">
              <h3>ייעוץ עיצוב</h3>
              <p>התייעצות מקצועית לפרויקטים שלך</p>
            </div>
            <div className="service-card">
              <h3>בחירת ריהוט</h3>
              <p>עזרה בבחירת ריהוט וקישוטים</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="container">
          <h2>צור קשר איתנו</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="שם מלא"
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <input
                type="tel"
                name="phone"
                placeholder="טלפון"
                value={formData.phone}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="דוא״ל"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="ספר לנו על הפרויקט שלך"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                className="form-textarea"
              ></textarea>
            </div>
            <button type="submit" className="form-button">
              {submitted ? '✓ הודעה נשלחה!' : 'שלח הודעה'}
            </button>
          </form>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info">
        <div className="container">
          <h2>דרכי התקשרות</h2>
          <div className="contact-links">
            <a href="tel:+19328518914" className="contact-link">
              <span className="icon">📞</span>
              <span>832-851-8914</span>
            </a>
            <a href="mailto:info@ocdinteriord.com" className="contact-link">
              <span className="icon">📧</span>
              <span>info@ocdinteriord.com</span>
            </a>
            <a href="https://wa.me/19328518914" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="icon">💬</span>
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              📷 Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              f Facebook
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              🎵 TikTok
            </a>
          </div>
        </div>
      </section>

      {/* Sticky WhatsApp Button */}
      <a href="https://wa.me/19328518914" target="_blank" rel="noopener noreferrer" className="whatsapp-button">
        <span>💬</span>
      </a>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 OCD Interior Design. כל הזכויות שמורות.</p>
      </footer>
    </div>
  )
}
