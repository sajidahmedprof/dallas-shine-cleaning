import { useState } from 'react'
import {
  ArrowRight, Check, CheckCircle2, ChevronDown, Clock3, Leaf,
  Menu, Phone, ShieldCheck, Sparkles, Star, X, MapPin, Mail
} from 'lucide-react'
import { isSupabaseConfigured, supabase } from './supabaseClient'

const services = [
  {
    number: '01',
    title: 'Standard home cleaning',
    description: 'A refreshing clean for the spaces you use every day, from kitchens to bedrooms.',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=85',
    tag: 'Most popular'
  },
  {
    number: '02',
    title: 'Deep cleaning',
    description: 'Extra attention for built-up dust, overlooked corners and the details that matter.',
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=85',
    tag: 'Extra detail'
  },
  {
    number: '03',
    title: 'Move-in / move-out',
    description: 'A fresh start for an empty home, with a detailed top-to-bottom cleaning checklist.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
    tag: 'Moving soon?'
  },
  {
    number: '04',
    title: 'Small office cleaning',
    description: 'A tidy, welcoming workspace for your team and the people who visit.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85',
    tag: 'For businesses'
  }
]

const benefits = [
  ['Thoughtful attention', 'A clear checklist helps keep the little details from being overlooked.'],
  ['Flexible scheduling', 'Choose a preferred day and tell us what works best for your household.'],
  ['A personal approach', 'Tell us what matters most and we can discuss a cleaning plan around it.']
]

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" onClick={close} aria-label="Dallas Shine home">
          <span className="brand-mark"><Sparkles size={21} /></span>
          <span className="brand-copy">DALLAS SHINE<span>CLEANING CO.</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <a href="#services" onClick={close}>Services</a>
          <a href="#about" onClick={close}>Why Dallas Shine</a>
          <a href="#reviews" onClick={close}>Reviews</a>
          <a href="#contact" onClick={close}>Contact</a>
          <a className="nav-cta" href="#contact" onClick={close}>Get a free estimate <ArrowRight size={16} /></a>
        </nav>
      </div>
    </header>
  )
}

function QuoteForm() {
  const [form, setForm] = useState({
    full_name: '', email: '', phone: '', service: '', preferred_date: '', zip_code: '', message: '', website: ''
  })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    // Honeypot: normal visitors will never see or fill this field.
    if (form.website) {
      setStatus('success')
      return
    }

    if (!isSupabaseConfigured) {
      setError('The demo form is not connected yet. Please configure the Supabase environment variables.')
      return
    }

    setStatus('loading')
    const payload = {
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      service: form.service,
      preferred_date: form.preferred_date || null,
      zip_code: form.zip_code.trim() || null,
      message: form.message.trim() || null
    }

    const { error: submitError } = await supabase
      .from('quote_requests')
      .insert([payload])

    if (submitError) {
      console.error('Supabase submission error:', submitError)
      setError('We could not send your request right now. Please try again in a moment.')
      setStatus('idle')
      return
    }

    setStatus('success')
    setForm({ full_name: '', email: '', phone: '', service: '', preferred_date: '', zip_code: '', message: '', website: '' })
  }

  if (status === 'success') {
    return (
      <div className="success-panel" role="status">
        <span className="success-icon"><CheckCircle2 size={30} /></span>
        <h3>Thanks for reaching out!</h3>
        <p>Your demo enquiry has been submitted. In a real business deployment, the team would follow up with you shortly.</p>
        <button className="button button-outline" onClick={() => setStatus('idle')}>Send another request</button>
      </div>
    )
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <div className="form-intro">
        <span className="eyebrow">LET'S GET STARTED</span>
        <h3>Request your free estimate</h3>
        <p>Tell us a little about your space. We'll be in touch to discuss the details.</p>
      </div>
      <div className="form-grid">
        <label>Full name *
          <input name="full_name" value={form.full_name} onChange={update} placeholder="Your name" required minLength="2" maxLength="100" autoComplete="name" />
        </label>
        <label>Email address *
          <input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required maxLength="254" autoComplete="email" />
        </label>
        <label>Phone number *
          <input name="phone" type="tel" value={form.phone} onChange={update} placeholder="(214) 555-0123" required minLength="7" maxLength="30" autoComplete="tel" />
        </label>
        <label>ZIP code
          <input name="zip_code" value={form.zip_code} onChange={update} placeholder="e.g. 75201" maxLength="12" autoComplete="postal-code" />
        </label>
        <label className="full-field">What do you need cleaned? *
          <span className="select-wrap">
            <select name="service" value={form.service} onChange={update} required>
              <option value="">Choose a service</option>
              <option>Standard home cleaning</option>
              <option>Deep cleaning</option>
              <option>Move-in / move-out cleaning</option>
              <option>Small office cleaning</option>
              <option>Not sure yet</option>
            </select>
            <ChevronDown size={17} />
          </span>
        </label>
        <label className="full-field">Preferred date
          <input name="preferred_date" type="date" value={form.preferred_date} onChange={update} />
        </label>
        <label className="full-field">Anything else we should know?
          <textarea name="message" value={form.message} onChange={update} rows="4" maxLength="1500" placeholder="Tell us about your space or any special requests..." />
        </label>
        <label className="honeypot" aria-hidden="true">Website
          <input name="website" tabIndex="-1" autoComplete="off" value={form.website} onChange={update} />
        </label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      {!isSupabaseConfigured && <p className="form-note">Demo setup required: add your Supabase URL and anon/publishable key to the environment.</p>}
      <button className="button button-primary submit-button" type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending request...' : 'Send my request'} <ArrowRight size={17} />
      </button>
      <p className="privacy-note"><ShieldCheck size={14} /> Your information is used only to respond to this enquiry.</p>
    </form>
  )
}

function App() {
  return (
    <>
      <div className="demo-banner"><Sparkles size={13} /> WEBSITE CONCEPT DEMO · FICTIONAL BUSINESS · NOT A REAL CLEANING SERVICE</div>
      <Header />
      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="container hero-content">
            <div className="hero-copy">
              <span className="hero-kicker"><span /> A FRESHER FEELING STARTS HERE</span>
              <h1>A cleaner home.<br /><em>A brighter day.</em></h1>
              <p>Thoughtful home cleaning for the spaces where life happens. Come home to a little more calm, comfort and shine.</p>
              <div className="hero-actions">
                <a href="#contact" className="button button-light">Request a free estimate <ArrowRight size={17} /></a>
                <a href="#services" className="text-link-light">Explore services <ArrowRight size={16} /></a>
              </div>
              <div className="hero-trust">
                <div className="trust-icon"><Leaf size={19} /></div>
                <span>Careful details. A welcoming home.<br /><strong>A clean you can feel good about.</strong></span>
              </div>
            </div>
          </div>
          <div className="hero-stamp"><Sparkles size={19} /><span>MAKE ROOM<br />FOR FRESH</span></div>
        </section>

        <section className="intro section-pad">
          <div className="container intro-grid">
            <div>
              <span className="eyebrow">WELCOME TO DALLAS SHINE</span>
              <h2>More time for what<br /><em>makes you feel at home.</em></h2>
            </div>
            <div className="intro-copy">
              <p>A clean space can change the feel of your whole day. Our cleaning concept is built around thoughtful service, clear communication and the little finishing touches that make a difference.</p>
              <a href="#about" className="text-link">Get to know us <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="container">
            <div className="section-heading">
              <div><span className="eyebrow">WHAT WE CAN HELP WITH</span><h2>Cleaning that fits<br /><em>your kind of life.</em></h2></div>
              <p>From a regular refresh to a detailed reset, explore a service concept designed around your space.</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-image-wrap">
                    <img src={service.image} alt="" loading="lazy" />
                    <span className="service-tag">{service.tag}</span>
                  </div>
                  <div className="service-card-body">
                    <span className="service-number">{service.number}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a href="#contact" className="card-link">Ask about this service <ArrowRight size={15} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="container about-grid">
            <div className="about-photo">
              <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85" alt="Bright, tidy living room" loading="lazy" />
              <div className="photo-note"><Sparkles size={20} /><span>A little more breathing room<br /><strong>starts with a fresh space.</strong></span></div>
            </div>
            <div className="about-content">
              <span className="eyebrow">THE DALLAS SHINE DIFFERENCE</span>
              <h2>It's not just about clean.<br /><em>It's about how you feel.</em></h2>
              <p className="about-lead">The best kind of clean gives you one less thing to think about. Our service concept puts your priorities, your schedule and your space first.</p>
              <div className="benefit-list">
                {benefits.map(([title, text]) => <div className="benefit" key={title}><span><Check size={17} /></span><div><h3>{title}</h3><p>{text}</p></div></div>)}
              </div>
              <a href="#contact" className="button button-primary">Let's talk about your space <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="review-section section-pad" id="reviews">
          <div className="container review-inner">
            <span className="eyebrow">A NOTE ABOUT TRUST</span>
            <h2>Good service should<br /><em>feel good, too.</em></h2>
            <p>This is a design demonstration. Add verified customer reviews here after the real business owner supplies and approves them.</p>
            <div className="review-placeholder"><Star /><Star /><Star /><Star /><Star /><span>Customer reviews can appear here</span></div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <span className="eyebrow">YOUR FRESH START</span>
              <h2>Let's make your<br /><em>space shine.</em></h2>
              <p>Share a few details and we'll be ready to discuss a cleaning plan that works for you.</p>
              <div className="contact-detail"><span><MapPin size={18} /></span><div><strong>Serving the Dallas area</strong><small>Dallas, Texas · Demo location</small></div></div>
              <div className="contact-detail"><span><Clock3 size={18} /></span><div><strong>Flexible scheduling</strong><small>Tell us your preferred day in the form</small></div></div>
              <div className="contact-detail"><span><Mail size={18} /></span><div><strong>Enquiry form</strong><small>Send your request any time</small></div></div>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-main">
          <a className="brand brand-footer" href="#home"><span className="brand-mark"><Sparkles size={20} /></span><span className="brand-copy">DALLAS SHINE<span>CLEANING CO.</span></span></a>
          <p>A cleaner home. A brighter day.</p>
          <a href="#home" className="back-top">Back to top ↑</a>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Dallas Shine Cleaning Co. · Fictional demo website</span><span>Designed as a sample business website</span></div>
      </footer>
    </>
  )
}

export default App
