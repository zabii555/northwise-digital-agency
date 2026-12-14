import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Img } from './ui'
export default function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 160])
  return (
    <section id="home" className="hero">
      <motion.div className="bg" style={{ y }}><Img name="hero" w={1800} alt="Modern office towers" loading="eager" /></motion.div>
      <div className="shade" />
      {[1, 2, 3].map(i => <motion.span key={i} aria-hidden="true" className={`shape s${i}`}
        animate={{ y: [0, -24, 0], rotate: [0, 18, 0] }} transition={{ duration: 6 + i * 2, repeat: Infinity }} />)}
      <div className="wrap">
        <motion.h1 initial="off" animate="on" transition={{ staggerChildren: 0.09 }}>
          {'Transform Your Vision Into Digital Success'.split(' ').map((word, i) =>
            <motion.span key={i} variants={{ off: { opacity: 0, y: 40 }, on: { opacity: 1, y: 0 } }}>{word}{' '}</motion.span>)}
        </motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          <p>We help ambitious businesses plan, design and build the digital work that wins customers.</p>
          <div className="actions">
            <a className="btn" href="#services">Explore Services <ArrowRight size={18} /></a>
            <a className="btn glass" href="#contact">Let's Talk</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
