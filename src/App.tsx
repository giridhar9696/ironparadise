import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { OriginButton } from '@/components/ui/origin-button'
import { WordDrum } from '@/components/ui/word-drum'
import TestimonialsVerticalMarquee from '@/components/ui/testimonials-with-verticalmarquee'
import { enquiry, maps, programs, plans, faqs, testimonials } from './data/site'

function Brand({ onClick }: { onClick?: () => void }) {
  return <a className="brand" href="#home" aria-label="Iron Paradise home" onClick={onClick}>
    <svg className="brand-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M3 17h6v14H3zm8-7h7v28h-7zm9 11h8v6h-8zm10-11h7v28h-7zm9 7h6v14h-6z" fill="currentColor" /></svg>
    <span>IRON PARADISE<small>BUILT TO BECOME.</small></span>
  </a>
}

const drumItems = programs.map(program => ({ ...program, href: enquiry(program.topic) }))
const navItems = [['The Paradise', '#about'], ['Programs', '#programs'], ['Memberships', '#memberships'], ['Find us', '#visit']]

export default function App() {
  const root = useRef<HTMLDivElement>(null)
  const menuToggle = useRef<HTMLElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('Quarterly')
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const plan = plans.find(item => item.name === selectedPlan)!

  useEffect(() => {
    const container = root.current
    if (!container) return
    const media = gsap.matchMedia()
    const ctx = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-enter', { y: 38, autoAlpha: 0, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.1 })
        gsap.from('.hero-photo', { scale: 1.08, duration: 1.8, ease: 'power2.out' })
        gsap.to('.hero-photo', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } })
        gsap.utils.toArray<HTMLElement>('.reveal').forEach(el => gsap.from(el, { y: 32, autoAlpha: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }))
      }, container)
    }, container)
    let disposed = false
    document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })
    return () => { disposed = true; media.revert(); ctx.revert() }
  }, [])

  useEffect(() => { ScrollTrigger.refresh() }, [openFaq, selectedPlan])
  useEffect(() => {
    if (!menuOpen) return
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenuOpen(false); menuToggle.current?.focus() } }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [menuOpen])

  return <div ref={root} className="site-root">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header">
      <Brand onClick={() => setMenuOpen(false)} />
      <nav className="desktop-nav" aria-label="Main navigation">{navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <OriginButton href={enquiry()} target="_blank" rel="noopener noreferrer" className="button nav-cta">LET’S TALK <span>↗</span></OriginButton>
      <OriginButton ref={menuToggle} className="menu-toggle" aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'}</OriginButton>
      {menuOpen && <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
        {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label} <span>↗</span></a>)}
        <OriginButton className="mobile-chat" href={enquiry()} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Chat on WhatsApp ↗</OriginButton>
      </nav>}
    </header>

    <main id="main">
      <section id="home" className="hero">
        <div className="hero-photo-wrap"><img className="hero-photo" src="/images/hero.png" alt="Athlete preparing for a strength workout in a dark, modern gym — illustrative demo image" fetchPriority="high" width="1536" height="1024" /></div>
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <p className="eyebrow hero-enter"><span className="status-dot" /> YOUR STRONGER SELF STARTS HERE · VIZAG</p>
          <h1 className="hero-enter">FIND YOUR<br /><em>STRONG.</em></h1>
          <p className="hero-description hero-enter">More than a gym. A place to become.<br />Expert guidance. Real effort. A stronger you.</p>
          <div className="hero-actions hero-enter"><OriginButton href={enquiry('getting started')} target="_blank" rel="noopener noreferrer" className="button">START YOUR JOURNEY <span>↗</span></OriginButton><OriginButton href="#programs" className="text-link">Explore programs <span>↓</span></OriginButton></div>
          <div className="hero-proof hero-enter"><span className="proof-stars">★★★★★</span><p><strong>4.9 <span>/ 5 on Google</span></strong><a href={maps} target="_blank" rel="noopener noreferrer">32 reviews. A community that shows up. ↗</a></p></div>
        </div>
        <div className="hero-side">COMMIT TO YOURSELF. WE’LL MEET YOU THERE.</div>
        <div className="hero-bottom wrap"><a href="#about">SCROLL TO GET STRONGER <span>↓</span></a><span className="hero-location">17.7557° N · 83.2200° E</span></div>
      </section>

      <div className="belief-band" aria-label="Our values"><span>EVERY BODY. EVERY BEGINNING.</span><span className="band-star">✳</span><span>ONE STRONGER COMMUNITY.</span><span className="band-star">✳</span><span>IRON PARADISE</span><span className="band-star">✳</span></div>

      <section id="about" className="about section wrap">
        <div className="about-heading reveal"><h2>SERIOUS ABOUT<br />TRAINING.<br /><span className="muted-heading">HUMAN AT HEART.</span></h2></div>
        <div className="about-copy reveal"><span className="mini-mark">↗</span><p className="large-copy">You don’t have to be fit to belong.<br />You just have to begin.</p><p>Whether you’re picking up your first dumbbell or chasing a new personal best, you’ll find your place here. Thoughtful coaching, well-kept equipment, and people who want to see you grow.</p><div className="values"><div><span>01</span><h3>Good people. Great coaching.</h3><p>Respectful trainers who meet you at your level.</p></div><div><span>02</span><h3>Clean space. Clear focus.</h3><p>A hygienic training floor you can feel good in.</p></div><div><span>03</span><h3>Real training. Fair pricing.</h3><p>Make fitness part of your life, within your budget.</p></div></div></div>
      </section>

      <section id="programs" className="programs programs-drum-section">
        <div className="wrap section-top reveal"><div><h2>YOUR GOALS.<br /><span className="muted-heading">YOUR KIND OF TRAINING.</span></h2></div><p>Build strength. Move better. Feel like yourself.<br />Find the support to take your next step.</p></div>
        <WordDrum items={drumItems} spacing={20} />
      </section>

      <section id="after-programs" className="coaching">
        <div className="coaching-image"><img src="/images/training.png" alt="Illustrative image of a woman training with guidance from a coach" loading="lazy" width="1536" height="1024" /></div>
        <div className="coaching-copy reveal"><p className="eyebrow">THE RIGHT PEOPLE IN YOUR CORNER</p><h2>BIG GOALS.<br />SMALL STEPS.<br /><em>REAL SUPPORT.</em></h2><p>Fitness isn’t one-size-fits-all. From building strength to working toward a body transformation, our approach starts with you, your experience, and your everyday life.</p><OriginButton href={enquiry('personal coaching and my fitness goals')} className="button" target="_blank" rel="noopener noreferrer">MEET YOUR NEXT CHAPTER <span>↗</span></OriginButton><span className="image-note">Illustrative demo photography</span></div>
      </section>

      <section id="memberships" className="memberships section wrap"><div className="section-top reveal"><div><h2>LESS EXCUSES.<br /><span className="muted-heading">MORE POSSIBILITIES.</span></h2></div><p>Your goals deserve a place in your budget.<br />Find a plan. Make a start.</p></div>
        <div className="plan-controls" role="group" aria-label="Choose membership">{plans.map(item => <OriginButton key={item.name} className={selectedPlan === item.name ? 'active' : ''} aria-pressed={selectedPlan === item.name} onClick={() => setSelectedPlan(item.name)}>{item.name} {item.name === 'Quarterly' && <span className="popular-badge">POPULAR</span>}</OriginButton>)}</div>
        <div className="plan-panel reveal"><div className="plan-price" key={selectedPlan}><p className="eyebrow">{selectedPlan.toUpperCase()} MEMBERSHIP</p><p className="price"><span>₹</span>{plan.price}<small>{plan.period}</small></p><p>{plan.saving}</p><span className="demo-label">DEMO PRICING · CONFIRM CURRENT RATES WITH US</span></div><ul>{plan.features.map(feature => <li key={feature}><span>✓</span>{feature}</li>)}</ul><div className="plan-action"><OriginButton href={enquiry(`the ${selectedPlan.toLowerCase()} membership`)} target="_blank" rel="noopener noreferrer" className="button">LET’S GET STARTED <span>↗</span></OriginButton><p>No checkout. No pressure.<br />Just a conversation on WhatsApp.</p></div></div>
      </section>

      <TestimonialsVerticalMarquee testimonials={testimonials} sourceUrl={maps} />

      <section className="faq section wrap"><div className="reveal"><p className="eyebrow">BEFORE YOUR FIRST REP</p><h2>GOOD QUESTIONS.<br /><span className="muted-heading">STRAIGHT ANSWERS.</span></h2><OriginButton href={enquiry('a question about the gym')} target="_blank" rel="noopener noreferrer" className="text-link">Ask us anything <span>↗</span></OriginButton></div><div className="faq-list reveal">{faqs.map((faq, index) => <div key={faq.q} className="faq-item"><h3><OriginButton aria-expanded={openFaq === index} aria-controls={`answer-${index}`} onClick={() => setOpenFaq(openFaq === index ? null : index)}>{faq.q}<span>{openFaq === index ? '−' : '+'}</span></OriginButton></h3><div hidden={openFaq !== index} id={`answer-${index}`} className="faq-answer">{faq.a}</div></div>)}</div></section>

      <section id="visit" className="visit"><div className="wrap visit-inner"><div className="reveal"><p className="eyebrow">YOUR NEXT CHAPTER STARTS IN VIZAG</p><h2>WALK IN.<br /><span>LEVEL UP.</span></h2><p>Simhachalam Road, beside Balaji Public School<br />Gopalapatnam, Visakhapatnam</p><OriginButton href={maps} target="_blank" rel="noopener noreferrer" className="text-link">GET DIRECTIONS <span>↗</span></OriginButton></div><div className="visit-card reveal"><span className="visit-cross">✳</span><h3>ONE MESSAGE.<br />YOUR FIRST STEP.</h3><p>Tell us where you’re starting.<br />We’ll help you figure out what’s next.</p><OriginButton href={enquiry('arranging my first gym visit')} target="_blank" rel="noopener noreferrer" className="button dark-button">CHAT ON WHATSAPP <span>↗</span></OriginButton><a className="visit-number" href={enquiry()} target="_blank" rel="noopener noreferrer">+91 77802 70348</a></div></div></section>
    </main>

    <footer className="footer wrap"><div className="footer-top"><Brand /><p>A little stronger. Every single day.</p><OriginButton href="#home" className="back-top">BACK TO TOP ↑</OriginButton></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Iron Paradise. Demo website.</span><span>Illustrative AI imagery · Sample memberships and program content</span><a href={enquiry()} target="_blank" rel="noopener noreferrer">LET’S TALK ↗</a></div></footer>
    <OriginButton className="floating-chat" href={enquiry()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Iron Paradise on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.7" /><path d="M9 8c0 3 1 4 4 5l1-1 2 1c-1 3-6 1-8-3-.5-1 0-2 1-2Z" fill="currentColor" /></svg><span>LET’S TALK</span></OriginButton>
  </div>
}
