import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import {
  AboutPage,
  ContactPage,
  HomePage,
  ProcessPage,
  ProjectsPage,
  ServicesPage,
} from './pages'
import { FloatingWhatsApp, Footer, Header, LoadingScreen } from './components'

function ScrollAndMeta() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Shree Innovate | Turning Ideas Into Reality',
      '/about': 'About Us | Shree Innovate',
      '/services': 'Engineering & Technology Services | Shree Innovate',
      '/projects': 'Project Gallery | Shree Innovate',
      '/process': 'Our Process | Shree Innovate',
      '/contact': 'Start Your Project | Shree Innovate',
    }
    const descriptions: Record<string, string> = {
      '/': 'Shree Innovate turns ideas into practical engineering, hardware, software, IoT and academic project solutions.',
      '/about': 'Meet Shree Innovate, an engineering and technology partner making ideas work in the real world.',
      '/services': 'Explore academic project guidance, hardware and software development, IoT, automation, robotics and custom innovation services.',
      '/projects': 'Explore representative engineering, IoT, robotics, AI and software project concepts from Shree Innovate.',
      '/process': 'See how Shree Innovate takes your project from ideation and design through development and delivery.',
      '/contact': 'Tell Shree Innovate about your idea and start a conversation about your next engineering or technology project.',
    }

    document.title = titles[pathname] ?? 'Shree Innovate | Turning Ideas Into Reality'
    let metaDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.name = 'description'
      document.head.append(metaDescription)
    }
    metaDescription.content =
      descriptions[pathname] ?? descriptions['/']

    if (hash) {
      const timer = window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

function NotFoundPage() {
  return (
    <section className="not-found">
      <span className="eyebrow"><span className="eyebrow__line" />404 / PAGE NOT FOUND</span>
      <h1>This page is<br /><em>still a work in progress.</em></h1>
      <p>The page you’re looking for isn’t here — yet.</p>
      <Link className="button button--primary" to="/">
        <ArrowLeft size={16} /> Back to home
      </Link>
      <Link className="not-found__contact" to="/contact">
        Or start a project <ArrowUpRight size={14} />
      </Link>
    </section>
  )
}

function App() {
  return (
    <>
      <ScrollAndMeta />
      <LoadingScreen />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

export default App
