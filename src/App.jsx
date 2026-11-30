import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, X, Menu, Copy, Check, Asterisk } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const links = [
  ['01', 'HOME', 'top'],
  ['02', 'WORK', 'work'],
  ['03', 'ABOUT', 'about'],
  ['04', 'WHAT I DO', 'services'],
  ['05', 'CONTACT', 'contact'],
]

const projects = [
  { number: '01', title: 'Project one', category: 'A closer look at the work', year: '—', tone: 'work-art--one', mark: '01' },
  { number: '02', title: 'Project two', category: 'More work to explore', year: '—', tone: 'work-art--two', mark: '02' },
  { number: '03', title: 'Project three', category: 'Something in progress', year: '—', tone: 'work-art--three', mark: '03' },
]

const services = [
  { number: '01', title: 'Websites', copy: 'Clear, considered websites that help people understand what you do.' },
  { number: '02', title: 'Web experiences', copy: 'Useful, easy-to-follow experiences that work beautifully across screens.' },
  { number: '03', title: 'Creative development', copy: 'Thoughtful details, movement and interactions that give a website its character.' },
  { number: '04', title: 'Ongoing support', copy: 'A steady hand to improve, update and look after your website as it grows.' },
]

function App() {
  const root = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero__eyebrow, .hero__line, .hero__meta, .hero__scroll',
        { y: 34, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out', delay: 0.15 }
      )
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(element, { y: 28, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true }
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    const onKey = (event) => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const goTo = (id) => {
    setMenuOpen(false)
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('franklinsylva007@gmail.com')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = 'mailto:franklinsylva007@gmail.com'
    }
  }

  return (
    <div className="site-shell" ref={root}>
      <div className="grain" aria-hidden="true" />
      <header className="navbar">
        <a className="navbar__brand" href="#top" aria-label="Franklin Sylva home">F<span>.</span></a>
        <nav className="navbar__desktop" aria-label="Main navigation">
          {links.slice(1).map(([number, label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}
        </nav>
        <div className="navbar__availability"><i /> OPEN TO OPPORTUNITIES</div>
        <button className={menuOpen ? 'navbar__toggle is-open' : 'navbar__toggle'} onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <div className={menuOpen ? 'menu-overlay is-visible' : 'menu-overlay'} aria-hidden={!menuOpen}>
        <div className="menu-overlay__inner">
          <span className="menu-overlay__eyebrow">TAKE A LOOK AROUND</span>
          <nav aria-label="Mobile navigation">
            {links.map(([number, label, id]) => (
              <button key={id} onClick={() => goTo(id)}><span>{number}</span><strong>{label}</strong><ArrowUpRight /></button>
            ))}
          </nav>
          <div className="menu-overlay__footer"><span>FRANKLIN SYLVA</span><span>PORT HARCOURT, NIGERIA</span><a href="mailto:franklinsylva007@gmail.com">SAY HELLO ↗</a></div>
        </div>
      </div>

      <main id="top">
        <section className="hero section-inner">
          <div className="hero__eyebrow"><span>FRONTEND DEVELOPER</span><span>PORT HARCOURT, NIGERIA · 2026</span></div>
          <div className="hero__content">
            <h1>
              <span className="hero__line-wrap"><span className="hero__line">GOOD IDEAS</span></span>
              <span className="hero__line-wrap"><span className="hero__line hero__line--indent">DESERVE</span></span>
              <span className="hero__line-wrap"><span className="hero__line">GOOD <em>WORK.</em></span></span>
            </h1>
            <div className="hero__side">
              <span className="hero__index">[ FRANKLIN SYLVA ]</span>
              <p>I make websites and digital experiences that are easy to use, thoughtful and made to last.</p>
              <a className="hero__round-link" href="#work" aria-label="Explore work"><ArrowDown /></a>
            </div>
          </div>
          <div className="hero__meta"><span>DESIGN-MINDED DEVELOPMENT</span><span>BUILT WITH CARE, FROM NIGERIA.</span></div>
          <a className="hero__scroll" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown /></a>
          <div className="hero__orb" aria-hidden="true"><span>F</span><Asterisk /></div>
        </section>

        <section className="marquee" aria-label="A little about my approach">
          <div className="marquee__track"><span>THOUGHTFUL BY DESIGN</span><Asterisk /><span>MADE TO BE USEFUL</span><Asterisk /><span>BUILT WITH CARE</span><Asterisk /><span>THOUGHTFUL BY DESIGN</span><Asterisk /><span>MADE TO BE USEFUL</span><Asterisk /></div>
        </section>

        <section className="about section-inner" id="about">
          <div className="section-kicker" data-reveal><span>01 / A LITTLE ABOUT ME</span><span>THE PERSON BEHIND THE WORK</span></div>
          <div className="about__grid">
            <h2 data-reveal>I LIKE MAKING<br />THINGS <em>MAKE SENSE.</em></h2>
            <div className="about__copy" data-reveal>
              <span className="about__asterisk"><Asterisk /></span>
              <p>I'm Franklin, a frontend developer based in Port Harcourt, Nigeria. I enjoy taking an idea and turning it into something people can actually use.</p>
              <p>I care about the small things — clear words, thoughtful layouts, smooth interactions and making sure a website feels just as good on a phone as it does on a computer.</p>
              <a href="#contact" className="text-link">LET'S TALK <ArrowUpRight /></a>
            </div>
          </div>
        </section>

        <section className="work section-inner" id="work">
          <div className="section-kicker" data-reveal><span>02 / SELECTED WORK</span><span>A FEW THINGS I'VE BEEN MAKING</span></div>
          <div className="work__heading" data-reveal><h2>MADE WITH<br /><em>INTENTION.</em></h2><p>Every project starts with a question:<br />how can this work better for people?</p></div>
          <div className="work__list">
            {projects.map(project => (
              <article className="work-card" key={project.number} data-reveal>
                <div className={`work-art ${project.tone}`}>
                  <span className="work-art__number">{project.number}</span>
                  <span className="work-art__shape" aria-hidden="true">{project.mark}</span>
                  <span className="work-art__caption">FRANKLIN SYLVA / SELECTED WORK</span>
                </div>
                <div className="work-card__meta"><div><span>({project.number})</span><h3>{project.title}</h3></div><p>{project.category}</p><span className="work-card__year">{project.year}</span><ArrowUpRight /></div>
              </article>
            ))}
          </div>
          <p className="work__note">PROJECT DETAILS AND CASE STUDIES WILL BE ADDED AS THEY'RE READY.</p>
        </section>

        <section className="services section-inner" id="services">
          <div className="section-kicker" data-reveal><span>03 / WHAT I CAN HELP WITH</span><span>THE THINGS I DO</span></div>
          <div className="services__intro" data-reveal><h2>LET'S MAKE<br /><em>IT WORK WELL.</em></h2><p>From the first idea to the final details, I care about making the whole experience feel considered.</p></div>
          <div className="services__grid">
            {services.map(service => <article className="service-card" key={service.number} data-reveal><div><span>{service.number}</span><ArrowUpRight /></div><h3>{service.title}</h3><p>{service.copy}</p></article>)}
          </div>
        </section>

        <section className="contact section-inner" id="contact">
          <div className="section-kicker" data-reveal><span>04 / GET IN TOUCH</span><span>GOOD THINGS START WITH A CONVERSATION</span></div>
          <div className="contact__main" data-reveal><span>HAVE AN IDEA OR A PROJECT?</span><h2>LET'S TALK<br /><em>ABOUT IT.</em></h2><button className="contact__email" onClick={copyEmail}><span>{copied ? 'EMAIL COPIED' : 'FRANKLINSYLVA007@GMAIL.COM'}</span>{copied ? <Check /> : <Copy />}</button></div>
          <div className="contact__bottom"><a href="tel:07040860338">CALL / 07040860338 <ArrowUpRight /></a><a href="mailto:franklinsylva007@gmail.com">SEND AN EMAIL <ArrowUpRight /></a><a href="#top">BACK TO TOP <ArrowUpRight /></a></div>
        </section>
      </main>

      <footer className="footer section-inner"><a href="#top">F<span>.</span></a><span>FRANKLIN SYLVA · FRONTEND DEVELOPER</span><span>PORT HARCOURT, NIGERIA</span><span>© {new Date().getFullYear()}</span></footer>
    </div>
  )
}

export default App
