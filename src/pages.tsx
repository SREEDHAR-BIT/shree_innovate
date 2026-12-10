import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CircuitBoard,
  Cpu,
  Lightbulb,
  MoveUpRight,
  Radio,
  ShieldCheck,
} from 'lucide-react'
import {
  CallToAction,
  ContactForm,
  Eyebrow,
  Reveal,
  SectionHeading,
} from './components'
import { benefits, processSteps, projects, services } from './data'

function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <section className="page-intro">
      <div className="container page-intro__inner">
        <div>
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1>{title}</h1>
            <p>{description}</p>
            <Link className="text-link" to="/contact">
              Tell us what you’re building <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
        <div className="page-intro__art" aria-hidden="true">
          <div className="page-intro__ring page-intro__ring--outer" />
          <div className="page-intro__ring page-intro__ring--inner" />
          <CircuitBoard />
          <span className="page-intro__cross">+</span>
          <span className="page-intro__cross page-intro__cross--two">+</span>
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service, index }: { service: (typeof services)[number]; index: number }) {
  const Icon = service.icon
  return (
    <Reveal delay={(index % 3) * 0.06}>
      <article className="service-card" id={service.id}>
        <div className="service-card__top">
          <span className="service-card__icon">
            <Icon size={22} strokeWidth={1.65} />
          </span>
          <span className="service-card__number">0{index + 1}</span>
        </div>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <ul className="service-card__list">
          {service.items.map((item) => (
            <li key={item}>
              <span className="bullet-dot" />
              {item}
            </li>
          ))}
        </ul>
        <Link
          className="service-card__link"
          to={`/contact?service=${encodeURIComponent(service.title)}`}
          aria-label={`Learn more about ${service.title}`}
        >
          Learn more <ArrowUpRight size={16} />
        </Link>
      </article>
    </Reveal>
  )
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number]
  index: number
}) {
  return (
    <Reveal delay={(index % 3) * 0.05}>
      <article className="project-card">
        <div className="project-card__image">
          <img src={project.image} alt={project.imageAlt} loading="lazy" />
          <span className="project-card__category">{project.category}</span>
          <Link
            to={`/contact?project=${encodeURIComponent(project.title)}`}
            aria-label={`Discuss a project like ${project.title}`}
            className="project-card__arrow"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="project-card__content">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      </article>
    </Reveal>
  )
}

function ProcessSteps({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`process-grid${compact ? ' process-grid--compact' : ''}`}>
      {processSteps.map((step, index) => (
        <Reveal delay={index * 0.08} key={step.number}>
          <article className="process-step">
            <div className="process-step__top">
              <span>{step.number}</span>
              <span className="process-step__dash" />
            </div>
            <h3>{step.name}</h3>
            <p>{step.description}</p>
          </article>
        </Reveal>
      ))}
    </div>
  )
}

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__grid" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <Reveal>
              <span className="hero__kicker">
                <span className="status-dot" /> ENGINEERING THE POSSIBLE
              </span>
              <h1>
                Turning ideas{' '}
                <br />
                into <span>reality</span>
              </h1>
              <p>
                From innovative concepts to fully functional products, we bring
                engineering, hardware, software and academic projects to life.
              </p>
              <div className="hero__actions">
                <Link className="button button--gold" to="/services">
                  Explore our services <ArrowRight size={17} />
                </Link>
                <Link className="button button--outline-light" to="/contact">
                  Start your project <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className="hero__principles">
                <span>IDEATE</span><i>•</i><span>INNOVATE</span><i>•</i>
                <span>IMPLEMENT</span><i>•</i><span>IMPACT</span>
              </div>
            </Reveal>
          </div>
          <Reveal className="hero-visual" delay={0.12}>
            <div className="hero-visual__halo hero-visual__halo--outer" />
            <div className="hero-visual__halo hero-visual__halo--inner" />
            <div className="hero-visual__circuit hero-visual__circuit--one" />
            <div className="hero-visual__circuit hero-visual__circuit--two" />
            <div className="hero-visual__circuit hero-visual__circuit--three" />
            <div className="hero-chip">
              <div className="hero-chip__pins">
                <span /><span /><span /><span /><span /><span /><span /><span />
              </div>
              <div className="hero-chip__body">
                <span className="hero-chip__mark">SI</span>
                <span className="hero-chip__label">IDEA ENGINE</span>
                <span className="hero-chip__spark">✳</span>
              </div>
              <div className="hero-chip__pins hero-chip__pins--bottom">
                <span /><span /><span /><span /><span /><span /><span /><span />
              </div>
            </div>
            <div className="hero-float hero-float--top">
              <span className="hero-float__icon"><Lightbulb size={17} /></span>
              <span><b>Ideas, engineered.</b><small>From spark to solution</small></span>
            </div>
            <div className="hero-float hero-float--bottom">
              <span className="hero-float__icon"><Radio size={17} /></span>
              <span><b>Built to connect.</b><small>Hardware × software</small></span>
            </div>
            <span className="hero-visual__coordinate">18°31′ N&nbsp; 73°51′ E</span>
          </Reveal>
        </div>
        <div className="hero__foot">
          <span>INNOVATION, FROM THE GROUND UP</span>
          <span className="hero__foot-line" />
          <a href="#about" aria-label="Scroll to about us">
            SCROLL TO EXPLORE <ChevronRight size={14} />
          </a>
        </div>
      </section>

      <section className="section section-about" id="about">
        <div className="container about-grid">
          <Reveal className="about-visual">
            <div className="about-visual__photo">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1100&q=85"
                alt="Engineer carefully assembling an electronic device"
                loading="lazy"
              />
              <span className="about-visual__frame" />
              <span className="about-visual__label">IDEA → IMPACT</span>
            </div>
            <div className="about-note">
              <Cpu size={21} />
              <span><b>Make it matter.</b><small>Technology with purpose.</small></span>
            </div>
          </Reveal>
          <Reveal className="about-copy">
            <SectionHeading
              eyebrow="WHO WE ARE"
              title={<>Made for the<br /><em>makers.</em></>}
            />
            <p>
              Shree Innovate is an innovation-driven technology and engineering
              company, turning ideas into practical, real-world applications.
            </p>
            <p>
              From academic project guidance to hardware, software, IoT,
              automation and robotics, we help students, entrepreneurs,
              researchers and businesses make their ideas real.
            </p>
            <p>
              Our mission is to make technology more accessible through
              innovative, affordable and reliable solutions.
            </p>
            <Link to="/about" className="text-link">
              Get to know us <ArrowUpRight size={16} />
            </Link>
            <div className="about-values">
              <span><Check size={14} /> Thoughtful engineering</span>
              <span><Check size={14} /> Real-world outcomes</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-services" id="services">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="WHAT WE DO"
              title={<>One team. Every step<br /><em>of the journey.</em></>}
              description="From the first sketch to the final solution, we bring the skills and care to move your project forward."
            />
          </Reveal>
          <div className="service-grid">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
          <Reveal className="section-bottom-link">
            <Link className="text-link" to="/services">
              Explore all services <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section-benefits">
        <div className="container">
          <div className="benefits-heading">
            <Reveal>
              <SectionHeading
                eyebrow="THE SHREE INNOVATE DIFFERENCE"
                title={<>Built around<br /><em>your ambition.</em></>}
                description="A good idea deserves a team that cares about the details as much as the destination."
              />
              <Link to="/about" className="text-link">
                Why work with us <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="benefit-grid">
            {benefits.map(({ title, description, icon: Icon }, index) => (
              <Reveal key={title} delay={(index % 2) * 0.08}>
                <article className="benefit-card">
                  <Icon size={22} strokeWidth={1.65} />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-projects" id="projects">
        <div className="container">
          <div className="section-head-row">
            <Reveal>
              <SectionHeading
                eyebrow="POSSIBILITIES IN PRACTICE"
                title={<>Ideas with<br /><em>room to grow.</em></>}
              />
            </Reveal>
            <Reveal>
              <Link className="text-link" to="/projects">
                View project gallery <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>
          <p className="gallery-note">Representative project concepts. Replace with your own work, images and details as your portfolio grows.</p>
          <div className="project-grid project-grid--home">
            {projects.slice(0, 3).map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-process" id="process">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="OUR WORK PROCESS"
              title={<>From “what if”<br /><em>to what’s next.</em></>}
              description="A clear, collaborative path turns ambitious thinking into something tangible."
            />
          </Reveal>
          <ProcessSteps compact />
          <Link to="/process" className="text-link process-link">
            See how we work <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <CallToAction />
    </>
  )
}

export function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="A LITTLE ABOUT US"
        title="We make ideas work in the real world."
        description="Shree Innovate is an engineering and technology partner for people with ideas worth building."
      />
      <section className="section">
        <div className="container about-story">
          <Reveal>
            <SectionHeading
              eyebrow="OUR PURPOSE"
              title={<>Innovation should<br /><em>make a difference.</em></>}
            />
          </Reveal>
          <Reveal className="about-story__copy">
            <p>
              We are an innovation-driven technology and engineering solutions
              company dedicated to transforming ideas into practical, real-world
              applications.
            </p>
            <p>
              We work across academic guidance, hardware and embedded
              development, software, IoT, automation and robotics. Every
              engagement begins with understanding what you want to achieve —
              then finding a clear, capable way to get there.
            </p>
            <p>
              Our mission is to empower students, entrepreneurs, researchers
              and businesses with technology that is innovative, affordable
              and dependable.
            </p>
            <Link className="button button--primary" to="/contact">
              Let’s build something <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="section section-benefits">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="WHAT GUIDES US"
              title={<>Our work, shaped<br /><em>by purpose.</em></>}
              centered
            />
          </Reveal>
          <div className="benefit-grid">
            {benefits.map(({ title, description, icon: Icon }, index) => (
              <Reveal key={title} delay={(index % 2) * 0.08}>
                <article className="benefit-card">
                  <Icon size={22} strokeWidth={1.65} />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="LEADERSHIP"
              title={<>Meet the<br /><em>founders.</em></>}
              centered
            />
          </Reveal>
          <div className="founder-grid">
            <Reveal>
              <article className="founder-card">
                <span className="founder-card__initials" aria-hidden="true">AR</span>
                <div>
                  <h3>Anusha R</h3>
                  <p>Founder</p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="founder-card">
                <span className="founder-card__initials" aria-hidden="true">SR</span>
                <div>
                  <h3>Sreedhar R</h3>
                  <p>Founder</p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  )
}

export function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="OUR CAPABILITIES"
        title="The right team for what’s next."
        description="A connected set of engineering, software and innovation services to take your idea from first thought to finished solution."
      />
      <section className="section section-services">
        <div className="container">
          <div className="service-grid">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
          <div className="service-promise">
            <ShieldCheck size={23} />
            <p>
              <b>One clear point of contact.</b> We work with you through
              requirements, development, testing and handover.
            </p>
            <Link className="text-link" to="/contact">Discuss your project <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  )
}

const projectCategories = [
  'All projects',
  ...new Set(projects.map((project) => project.category)),
]

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All projects')
  const visibleProjects =
    activeCategory === 'All projects'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <>
      <PageIntro
        eyebrow="A GALLERY OF POSSIBILITIES"
        title="Big thinking, made tangible."
        description="Explore the kinds of ideas and engineering challenges we love to take on."
      />
      <section className="section section-projects">
        <div className="container">
          <p className="gallery-note gallery-note--top">
            These are representative project concepts with placeholder imagery.
            Swap in your completed work and real project details when ready.
          </p>
          <div className="filter-list" role="group" aria-label="Filter projects by category">
            {projectCategories.map((category) => (
              <button
                className={`filter-button${activeCategory === category ? ' is-active' : ''}`}
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <motion.div layout className="project-grid project-grid--full">
            {visibleProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </motion.div>
        </div>
      </section>
      <CallToAction />
    </>
  )
}

export function ProcessPage() {
  return (
    <>
      <PageIntro
        eyebrow="HOW WE WORK"
        title="A thoughtful process. A real outcome."
        description="Great work comes from listening first, making a plan together and keeping every step moving."
      />
      <section className="section section-process">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="FOUR STEPS, ONE SHARED GOAL"
              title={<>A clear route<br /><em>from idea to impact.</em></>}
              description="You stay in the loop at every stage. No mystery handoffs, just a team building with you."
            />
          </Reveal>
          <ProcessSteps />
          <Reveal className="process-note">
            <div className="process-note__icon"><Lightbulb size={21} /></div>
            <p>
              <b>Every project is different.</b> The right scope and timeline
              starts with a conversation about your goals.
            </p>
            <Link to="/contact" className="text-link">Start a conversation <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>
      <CallToAction />
    </>
  )
}

export function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="LET’S MAKE SOMETHING REAL"
        title="Tell us what you’re imagining."
        description="A first conversation is all it takes. Share your idea, your challenge or the next thing you want to build."
      />
      <section className="section contact-section">
        <div className="container contact-layout">
          <Reveal className="contact-details">
            <SectionHeading
              eyebrow="GET IN TOUCH"
              title={<>Good things<br /><em>start here.</em></>}
              description="Tell us a little about your project and we’ll help figure out a practical next step."
            />
            <a className="contact-detail" href="mailto:shreeinnovate@gmail.com">
              <span className="contact-detail__icon">@</span>
              <span><small>Email us</small><b>shreeinnovate@gmail.com</b></span>
              <MoveUpRight size={16} />
            </a>
            <a className="contact-detail" href="tel:+911234567890">
              <span className="contact-detail__icon">↗</span>
              <span><small>Call us</small><b>+91 12345 67890</b></span>
              <MoveUpRight size={16} />
            </a>
            <a
              className="contact-detail"
              href="https://www.shreeinnovate.com"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-detail__icon">↗</span>
              <span><small>Find us online</small><b>www.shreeinnovate.com</b></span>
              <MoveUpRight size={16} />
            </a>
            <p className="placeholder-note">
              Phone number and website are placeholders — replace with your
              confirmed business details before launch.
            </p>
            <div className="contact-response">
              <span className="status-dot" />
              <span>Have an idea? We’d love to hear it.</span>
            </div>
          </Reveal>
          <Reveal className="contact-form-panel">
            <div className="contact-form-panel__heading">
              <span>PROJECT INQUIRY</span>
              <h2>Let’s start with the details.</h2>
              <p>Fields marked <b>*</b> are required.</p>
            </div>
            <ContactForm />
          </Reveal>
        </div>
      </section>
      <CallToAction />
    </>
  )
}
