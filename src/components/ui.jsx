import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { photos } from '../data'
export function Img({ name, w = 900, alt, ...props }) {
  const remote = `https://images.unsplash.com/photo-${photos[name]}?auto=format&fit=crop&w=${w}&q=75`
  const local = `/images/${name}.jpg`
  const [failed, setFailed] = useState(null)
  return <img src={failed === name ? remote : local} alt={alt} loading="lazy" onError={() => setFailed(name)} {...props} />
}
export const Reveal = ({ children, delay = 0, className }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay }}>{children}</motion.div>
)
export const Section = ({ id, title, intro, tone = '', children }) => (
  <section id={id} className={tone}><div className="wrap">
    {title && <Reveal className="head"><h2>{title}</h2>{intro && <p>{intro}</p>}</Reveal>}
    {children}
  </div></section>
)
export function Counter({ to, suffix }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    const run = animate(0, to, { duration: 1.6, onUpdate: v => setN(Math.round(v)) })
    return () => run.stop()
  }, [seen, to])
  return <strong ref={ref}>{n}{suffix}</strong>
}
export const Logo = () => <a className="logo" href="#home"><img src="/favicon.svg" alt="" />Northwise</a>
