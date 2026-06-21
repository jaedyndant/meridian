import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <div className="contact-layout">
      <div className="contact-info">
        <h1 className="contact-info__heading">
          Get in <em>Touch</em>
        </h1>
        <p style={{ color: 'var(--color-dim)', marginBottom: '3rem', lineHeight: 1.7 }}>
          Whether you are a researcher seeking expedition berths, a funding body exploring partnership, or a journalist requesting information, we welcome your enquiry.
        </p>

        <div className="contact-detail">
          <p className="contact-detail__label">Email</p>
          <p className="contact-detail__value">
            <a href="mailto:contact@meridian-research.no">contact@meridian-research.no</a>
          </p>
        </div>

        <div className="contact-detail">
          <p className="contact-detail__label">Address</p>
          <p className="contact-detail__value">
            Meridian Deep Ocean Research Institute<br />
            Nordnesgate 33<br />
            5005 Bergen, Norway
          </p>
        </div>

        <div className="contact-detail">
          <p className="contact-detail__label">Phone</p>
          <p className="contact-detail__value">
            <a href="tel:+4755236700">+47 55 23 67 00</a>
          </p>
        </div>

        <div className="contact-detail">
          <p className="contact-detail__label">Coordinates</p>
          <p className="contact-detail__value">60.3913 N, 5.3221 E</p>
        </div>
      </div>

      <div className="contact-form-wrap">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select a subject</option>
              <option value="expedition">Expedition Application</option>
              <option value="research">Research Collaboration</option>
              <option value="partnership">Funding / Partnership</option>
              <option value="media">Media / Press Enquiry</option>
              <option value="general">General Enquiry</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your interest or enquiry..."
              required
            />
          </div>

          <button type="submit" className="btn btn--filled" style={{ width: '100%', textAlign: 'center' }}>
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}
