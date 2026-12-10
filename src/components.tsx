import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, NavLink, useLocation, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Camera,
  ChevronDown,
  CircuitBoard,
  Mail,
  Menu,
  Network,
  MoveUpRight,
  X,
} from 'lucide-react'

const currentYear = new Date().getFullYear()

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Our Process', to: '/process' },
  { label: 'Contact Us', to: '/contact' },
]

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      className={`brand${compact ? ' brand--compact' : ''}`}
      to="/"
      aria-label="Shree Innovate — home"
    >
      <span className="brand__symbol" aria-hidden="true">
        <svg viewBox="0 0 42 42" fill="none">
          <path
            d="M21 3.5 37.5 13v16L21 38.5 4.5 29V13L21 3.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M12 26.5V15l9 8 9-8v11.5M21 23v6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <circle cx="12" cy="14" r="2" fill="#C9A96E" />
          <circle cx="30" cy="14" r="2" fill="#C9A96E" />
        </svg>
      </span>
      <span className="brand__copy">
        <span className="brand__name">SHREE INNOVATE</span>
        {!compact && (
          <span className="brand__tagline">Turning ideas into reality</span>
        )}
      </span>
    </Link>
  )
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="site-header">
      <div className="container header-inner">
        <BrandMark />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav
          className={`main-nav${menuOpen ? ' main-nav--open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navItems.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <Link
            className="button button--nav"
            to="/contact"
            onClick={() => setMenuOpen(false)}
          >
            Get a quote <ArrowUpRight size={15} strokeWidth={2} />
          </Link>
        </nav>
      </div>
      {menuOpen && (
        <button
          className="menu-scrim"
          aria-label="Close navigation menu"
          tabIndex={-1}
          onClick={() => setMenuOpen(false)}
        />
      )}
      {location.pathname !== '/' && (
        <div className="header-progress" aria-hidden="true" />
      )}
    </header>
  )
}

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="eyebrow__line" />
      {children}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string
  title: ReactNode
  description?: string
  centered?: boolean
}) {
  return (
    <div className={`section-heading${centered ? ' section-heading--center' : ''}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export function CallToAction() {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <Reveal className="cta-copy">
          <Eyebrow>YOUR NEXT BIG IDEA STARTS HERE</Eyebrow>
          <h2>Whatever your idea is, we turn it into reality.</h2>
          <p>
            Have an innovative idea or a project in mind? Let’s work together to
            transform your vision into something extraordinary.
          </p>
          <Link className="button button--gold" to="/contact">
            Start your project <ArrowUpRight size={17} />
          </Link>
        </Reveal>
        <div className="cta-mark" aria-hidden="true">
          <CircuitBoard strokeWidth={0.75} />
          <span className="cta-mark__orbit cta-mark__orbit--one" />
          <span className="cta-mark__orbit cta-mark__orbit--two" />
        </div>
        <ArrowDown className="cta-scroll" size={18} aria-hidden="true" />
      </div>
    </section>
  )
}

export function ContactForm() {
  const [status, setStatus] = useState('')
  const [searchParams] = useSearchParams()
  const service = searchParams.get('service') ?? ''
  const serviceCategory =
    [
      ['Academic', 'Academic project'],
      ['Hardware', 'Hardware development'],
      ['Software', 'Software development'],
      ['IoT', 'IoT & automation'],
      ['Robotics', 'Robotics & AI'],
      ['Custom', 'Custom innovation'],
    ].find(([serviceName]) => service.startsWith(serviceName))?.[1] ?? ''
  const project = searchParams.get('project')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const category = String(formData.get('category') ?? '').trim()
    const description = String(formData.get('description') ?? '').trim()
    const subject = encodeURIComponent(`Project inquiry — ${category || 'New project'}`)
    const body = encodeURIComponent(
      `Hello Shree Innovate,\n\n${description}\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nProject category: ${category}`,
    )

    setStatus(
      'Your email app should open with your inquiry. If it does not, email us directly at shreeinnovate@gmail.com.',
    )
    window.location.href = `mailto:shreeinnovate@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="form-field">
          <span>Full name <b>*</b></span>
          <input
            autoComplete="name"
            name="name"
            placeholder="Your name"
            required
            minLength={2}
          />
        </label>
        <label className="form-field">
          <span>Email address <b>*</b></span>
          <input
            autoComplete="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            required
          />
        </label>
        <label className="form-field">
          <span>Phone number</span>
          <input
            autoComplete="tel"
            name="phone"
            type="tel"
            placeholder="+91 98765 43210"
            pattern="[+0-9() .-]{7,20}"
            title="Enter a phone number using digits and common phone symbols."
          />
        </label>
        <label className="form-field">
          <span>Project category <b>*</b></span>
          <span className="select-wrap">
            <select name="category" required defaultValue={serviceCategory}>
              <option value="" disabled>
                Choose a category
              </option>
              <option>Academic project</option>
              <option>Hardware development</option>
              <option>Software development</option>
              <option>IoT & automation</option>
              <option>Robotics & AI</option>
              <option>Custom innovation</option>
              <option>Other</option>
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </span>
        </label>
        <label className="form-field form-field--full">
          <span>Tell us about your project <b>*</b></span>
          <textarea
            name="description"
            placeholder="A little about your idea, what you need, and your timeline..."
            required
            minLength={12}
            rows={5}
            defaultValue={project ? `I’m interested in a project like ${project}. ` : ''}
          />
        </label>
      </div>
      <button className="button button--primary form-submit" type="submit">
        Send inquiry <ArrowRight size={17} />
      </button>
      <p className="form-note" aria-live="polite">
        <Mail size={14} aria-hidden="true" />
        {status ||
          'This form opens your email app to send your inquiry; no message is stored on this website.'}
      </p>
    </form>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <BrandMark />
          <p>
            We build solutions that inspire, innovate and impact. Your trusted
            partner from idea to implementation.
          </p>
          <div className="footer-socials" aria-label="Social media">
            <a href="https://www.instagram.com/" aria-label="Instagram">
              <Camera size={17} />
            </a>
            <a href="https://www.facebook.com/" aria-label="Facebook">
              <span className="social-letter">f</span>
            </a>
            <a href="https://www.linkedin.com/" aria-label="LinkedIn">
              <Network size={17} />
            </a>
          </div>
        </div>
        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/about">About us</Link>
          <Link to="/services">Our services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/process">Our process</Link>
        </div>
        <div className="footer-links">
          <h3>What we do</h3>
          <Link to="/services#academic">Academic guidance</Link>
          <Link to="/services#hardware">Hardware development</Link>
          <Link to="/services#software">Software development</Link>
          <Link to="/services#iot">IoT & automation</Link>
        </div>
        <div className="footer-links footer-contact">
          <h3>Let’s talk</h3>
          <a href="mailto:shreeinnovate@gmail.com">shreeinnovate@gmail.com</a>
          <a href="tel:+911234567890">+91 12345 67890</a>
          <Link to="/contact" className="footer-contact-link">
            Tell us about your idea <MoveUpRight size={14} />
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {currentYear} Shree Innovate. All rights reserved.</span>
        <span className="footer-motto">IDEATE <i>•</i> INNOVATE <i>•</i> IMPLEMENT <i>•</i> IMPACT</span>
      </div>
    </footer>
  )
}

export function FloatingWhatsApp() {
  const message = encodeURIComponent(
    'Hi Shree Innovate, I would like to discuss a project.',
  )
  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/911234567890?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Shree Innovate on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16.04 3C8.86 3 3.02 8.82 3.02 15.98c0 2.3.61 4.55 1.77 6.54L3 29l6.67-1.74a13.1 13.1 0 0 0 6.36 1.62h.01c7.18 0 13.02-5.82 13.02-12.98S23.22 3 16.04 3Zm0 23.7a10.75 10.75 0 0 1-5.48-1.5l-.39-.23-3.96 1.03 1.06-3.85-.25-.4a10.67 10.67 0 0 1-1.64-5.77c0-5.89 4.8-10.68 10.72-10.68 5.91 0 10.72 4.79 10.72 10.68S21.96 26.7 16.04 26.7Zm5.88-8c-.32-.16-1.88-.93-2.17-1.04-.29-.1-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.7-.98-2.33-.26-.61-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.06 1.3 3.27.16.21 2.23 3.39 5.4 4.76.75.32 1.34.52 1.79.67.75.24 1.43.21 1.97.13.6-.09 1.88-.77 2.14-1.51.26-.74.26-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"
        />
      </svg>
      <span>Let’s talk</span>
    </a>
  )
}

export function LoadingScreen() {
  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.4, delay: 0.45 }}
      aria-hidden="true"
    >
      <BrandMark />
    </motion.div>
  )
}
