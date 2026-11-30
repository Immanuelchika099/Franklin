import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Asterisk, Menu, X, Copy, Check } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import './App.css'
import franklinPortrait from './assets/franklin-portrait.webp'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  { number: '01', title: 'Selected work', type: 'A closer look at what I build', year: '2026', tone: 'project-one' },
  { number: '02', title: 'More coming soon', type: 'New work is taking shape', year: '2026', tone: 'project-two' },
  { number: '03', title: 'The next thing', type: 'Always building forward', year: '2026', tone: 'project-three' },
]

const skills = ['HTML & CSS', 'JavaScript', 'React', 'Responsive design', 'UI implementation', 'Creative development']

function App() {
  const root = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [timecode, setTimecode] = useState('00:00:00')
  const [progress, setProgress] = useState(0)
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false })

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.85 })
    let frame
    const tick = (time) => { lenis.raf(time * 1000); frame = requestAnimationFrame(tick) }
    frame = requestAnimationFrame(tick)
    lenis.on('scroll', ({ scroll, limit }) => {
      setProgress(limit ? scroll / limit : 0)
      const seconds = Math.floor(scroll / 38)
      const h = String(Math.floor(seconds / 3600)).padStart(2, '0')
      const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')
      const s = String(seconds % 60).padStart(2, '0')
      setTimecode(`${h}:${m}:${s}`)
    })

    const ctx = gsap.context(() => {
      gsap.from('.hero-kicker, .hero-title-line, .hero-bottom', {
        y: 42, opacity: 0, duration: 1.05, stagger: 0.12, ease: 'power3.out', delay: 0.25
      })
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(element, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true }
        })
      })
    }, root)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      ctx.revert()
    }
  }, [])

  useEffect(() => {
    const move = (event) => setCursor({ x: event.clientX, y: event.clientY, visible: true })
    const leave = () => setCursor((current) => ({ ...current, visible: false }))
    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', leave)
    return () => { window.removeEventListener('mousemove', move); document.removeEventListener('mouseleave', leave) }
  }, [])

  const copyEmail = async () => {
    await navigator.clipboard.writeText('franklinsylva007@gmail.com')
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell" ref={root}>
      <div className="film-grain" aria-hidden="true" />
      <div className="cursor-dot" style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`, opacity: cursor.visible ? 1 : 0 }} />
      <div className="progress-line"><span style={{ transform: `scaleX(${progress})` }} /></div>
      <div className="timecode">TC&nbsp; {timecode}</div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Franklin home">F<span>.</span></a>
        <span className="header-location">PORT HARCOURT, NG</span>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          <a href="#work" onClick={closeMenu}>WORK <span>01</span></a>
          <a href="#about" onClick={closeMenu}>ABOUT <span>02</span></a>
          <a href="#contact" onClick={closeMenu}>CONTACT <span>03</span></a>
        </nav>
        <a className="availability" href="mailto:franklinsylva007@gmail.com"><i /> AVAILABLE FOR WORK</a>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-topline hero-kicker">
            <span>INDEPENDENT FRONTEND DEVELOPER</span>
            <span>BASED IN NIGERIA · 2026</span>
          </div>
          <div className="hero-main">
            <div className="hero-title-wrap" aria-label="Franklin">
              <div className="hero-title-line"><span className="hero-outline">FRANKLIN</span></div>
              <div className="hero-title-line hero-title-second"><span>SYLVA<span className="period">.</span></span></div>
            </div>
            <div className="hero-aside">
              <span className="aside-index">[ 001 — 026 ]</span>
              <p>I turn ideas into<br />thoughtful digital<br />experiences.</p>
              <a href="#work" className="round-link" aria-label="Explore selected work"><ArrowDownRight size={22} /></a>
            </div>
          </div>
          <div className="hero-image-frame">
            <div className="image-caption"><span>FIG. 01</span><span>FRANKLIN SYLVA — PORTRAIT</span></div>
            <div className="portrait-placeholder">
              <img className="franklin-portrait" src={franklinPortrait} alt="Franklin Sylva in a green traditional outfit" />
              <div className="portrait-copy"><span>THE PERSON BEHIND THE PIXELS</span><strong>MADE OF<br /><em>MORE.</em></strong></div>
              <div className="portrait-mark"><Asterisk size={54} strokeWidth={1} /></div>
              <div className="portrait-foot"><span>FRANKLIN SYLVA</span><span>PORT HARCOURT, NIGERIA</span></div>
            </div>
          </div>
          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE <ArrowDownRight size={15} /></span>
            <span className="hero-note">GOOD WORK. GOOD INTENTIONS.</span>
            <span>01 / 04</span>
          </div>
        </section>

        <section className="statement section-pad" id="about">
          <div className="section-label" data-reveal><span>01 / A LITTLE ABOUT ME</span><span>THE APPROACH</span></div>
          <div className="statement-content" data-reveal>
            <p className="statement-lead">I build for the <em>feeling</em><br />as much as the function.</p>
            <div className="statement-foot">
              <span className="asterisk"><Asterisk size={36} strokeWidth={1} /></span>
              <p>I'm Franklin, a frontend developer from Port Harcourt. I care about the details — how a page moves, how it feels, and how everything comes together.</p>
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="section-label" data-reveal><span>02 / SELECTED WORK</span><span>THE THINGS I'VE MADE</span></div>
          <div className="work-heading" data-reveal><h2>A FEW<br /><em>GOOD</em> THINGS.</h2><span>PROJECT INDEX<br />2024 — 2026</span></div>
          <div className="project-list">
            {projects.map((project) => (
              <article className={`project-card ${project.tone}`} key={project.number} data-reveal>
                <div className="project-art">
                  <span className="project-art-number">{project.number}</span>
                  <span className="project-art-word">{project.number === '01' ? 'FORM' : project.number === '02' ? 'PLAY' : 'NEXT'}</span>
                  <span className="project-art-corner">F / SYLVA</span>
                </div>
                <div className="project-meta">
                  <div><span className="project-index">({project.number})</span><h3>{project.title}</h3></div>
                  <span>{project.type}</span>
                  <span>{project.year}</span>
                  <span className="project-arrow"><ArrowUpRight size={19} /></span>
                </div>
              </article>
            ))}
          </div>
          <p className="work-footnote">MORE WORK IN THE MAKING. CHECK BACK SOON.</p>
        </section>

        <section className="credits-section section-pad">
          <div className="section-label" data-reveal><span>03 / THE TOOLKIT</span><span>WHAT I BRING</span></div>
          <div className="credits-layout">
            <h2 data-reveal>MADE WITH<br /><em>INTENTION.</em></h2>
            <div className="skills-list" data-reveal>
              {skills.map((skill, index) => <div className="skill-row" key={skill}><span>0{index + 1}</span><strong>{skill}</strong><ArrowUpRight size={16} /></div>)}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="section-label" data-reveal><span>04 / YOUR MOVE</span><span>THE CLOSING SCENE</span></div>
          <div className="contact-main" data-reveal>
            <span className="contact-kicker">HAVE SOMETHING IN MIND?</span>
            <h2>LET'S MAKE<br /><em>IT MATTER.</em></h2>
            <button className="email-button" onClick={copyEmail}><span>{copied ? 'EMAIL COPIED' : 'FRANKLINSYLVA007@GMAIL.COM'}</span>{copied ? <Check size={18} /> : <Copy size={18} />}</button>
          </div>
          <div className="contact-bottom">
            <a href="tel:07040860338">CALL / 070 4080 60338 <ArrowUpRight size={14} /></a>
            <a href="mailto:franklinsylva007@gmail.com">SEND AN EMAIL <ArrowUpRight size={14} /></a>
            <a href="#top">BACK TO TOP <ArrowUpRight size={14} /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-pad">
        <span>© FRANKLIN SYLVA 2026</span>
        <span>DESIGNED WITH INTENTION · BUILT WITH CARE</span>
        <a href="#top">FS<span>.</span></a>
      </footer>
    </div>
  )
}

export default App
