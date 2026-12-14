import { useEffect, useState } from 'react'
import { motion, MotionConfig, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Check, Star, X, Linkedin, Instagram, Twitter, Facebook } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Contact, { EMAIL } from './components/Contact'
import { Img, Reveal, Section, Counter, Logo } from './components/ui'
import { links, clients, services, projects, stats, benefits, steps, testimonials, posts } from './data'

const Stats = () => <div className="stats">{stats.map(([to, suffix, label]) =>
  <div key={label}><Counter to={to} suffix={suffix} /><span>{label}</span></div>)}</div>

function Modal({ item, onClose }) {
  useEffect(() => {
    const key = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [onClose])
  return (
    <motion.div className="overlay" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="modal" role="dialog" aria-modal="true" aria-label={item.title} onClick={e => e.stopPropagation()} initial={{ y: 40 }} animate={{ y: 0 }}>
        <button onClick={onClose} aria-label="Close" autoFocus><X /></button>
        <Img name={item.photo} alt={item.title} />
        <div><h3>{item.title}</h3><p>{item.text}</p><a className="btn" href="#contact" onClick={onClose}>Discuss your project</a></div>
      </motion.div>
    </motion.div>
  )
}

export default function App() {
  const [item, setItem] = useState(null)
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
        <Hero />
        <div className="trusted"><div className="wrap"><p>Trusted by growing teams</p>
          <ul>{clients.map(c => <li key={c}>{c}</li>)}</ul></div></div>
        <Section id="about">
          <div className="split">
            <Reveal><Img className="photo" name="about" alt="Team collaborating around a table" /></Reveal>
            <Reveal delay={0.15}>
              <h2>Consultants who also build</h2>
              <p>Northwise is a business consulting and digital agency. We connect strategy with design and engineering, so a good plan becomes a working product.</p>
              <Stats />
            </Reveal>
          </div>
        </Section>
        <Section id="services" tone="ice" title="Services built around growth" intro="Choose one service or combine them into a single roadmap.">
          <div className="grid three">{services.map(([Icon, title, text], i) =>
            <Reveal key={title} delay={(i % 3) * 0.1}>
              <a className="card service" href="#contact"><i><Icon /></i><h3>{title}</h3><p>{text}</p><ArrowUpRight className="go" /></a>
            </Reveal>)}</div>
        </Section>
        <Section id="projects" title="Featured projects" intro="A selection of the kind of work we take on.">
          <div className="grid two">{projects.map(p =>
            <Reveal key={p.title}><button className="project" onClick={() => setItem(p)}>
              <Img name={p.photo} alt={p.title} />
              <span><small>{p.tag}</small><b>{p.title}</b><em>{p.text}</em><u>View Project</u></span>
            </button></Reveal>)}</div>
        </Section>
        <Section id="why" tone="dark" title="Why choose Northwise">
          <div className="split">
            <Reveal><ul className="checks">{benefits.map(b => <li key={b}><Check />{b}</li>)}</ul><Stats /></Reveal>
            <Reveal delay={0.15}><Img className="photo" name="why" alt="Colleagues reviewing work together" /></Reveal>
          </div>
        </Section>
        <Section id="process" title="Our process">
          <ol className="grid four">{steps.map(([title, text], i) =>
            <li key={title}><Reveal delay={i * 0.12}><i>{i + 1}</i><h3>{title}</h3><p>{text}</p></Reveal></li>)}</ol>
        </Section>
        <Section id="testimonials" tone="ice" title="What clients say">
          <div className="grid three">{testimonials.map(([photo, name, company, quote]) =>
            <Reveal key={name}><figure className="card">
              <div className="stars" aria-label="5 out of 5 stars">{[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}</div>
              <blockquote>{quote}</blockquote>
              <figcaption><Img name={photo} w={120} alt={name} /><span><b>{name}</b>{company}</span></figcaption>
            </figure></Reveal>)}</div>
        </Section>
        <Section id="insights" title="Insights" intro="Short, practical notes for business owners.">
          <div className="grid three">{posts.map(p =>
            <Reveal key={p.title}><article className="card post">
              <Img name={p.photo} w={600} alt={p.title} />
              <div><small>{p.tag}, {p.date}</small><h3>{p.title}</h3><button onClick={() => setItem(p)}>Read More</button></div>
            </article></Reveal>)}</div>
        </Section>
        <Contact />
      </motion.main>
      <footer><div className="wrap grid four">
        <div><Logo /><p>Strategy, design and technology for growing businesses.</p>
          <div className="social">{[[Linkedin, 'linkedin'], [Instagram, 'instagram'], [Twitter, 'x'], [Facebook, 'facebook']].map(([Icon, site]) =>
            <a key={site} href={`https://www.${site}.com`} target="_blank" rel="noreferrer" aria-label={site}><Icon size={18} /></a>)}</div></div>
        <div><h4>Explore</h4>{links.map(l => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}</div>
        <div><h4>Services</h4>{services.map(s => <a key={s[1]} href="#services">{s[1]}</a>)}</div>
        <div><h4>Contact</h4><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href="tel:+92510000000">+92 51 000 0000</a><p>Rawalpindi, Pakistan</p></div>
      </div><p className="copy">© {new Date().getFullYear()} Northwise. All rights reserved.</p></footer>
      <AnimatePresence>{item && <Modal item={item} onClose={() => setItem(null)} />}</AnimatePresence>
    </MotionConfig>
  )
}
