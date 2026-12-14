import { useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import { Section } from './ui'
export const EMAIL = 'hello@northwise.example'
const empty = { name: '', email: '', subject: '', message: '' }
export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const submit = e => {
    e.preventDefault()
    const bad = {}
    if (form.name.trim().length < 2) bad.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) bad.email = 'Enter a valid email, like you@company.com.'
    if (form.subject.trim().length < 3) bad.subject = 'Enter a subject.'
    if (form.message.trim().length < 20) bad.message = 'Write at least 20 characters.'
    setErrors(bad)
    if (Object.keys(bad).length) return
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)}`
    setSent(true)
  }
  return (
    <Section id="contact" tone="dark" title="Let's talk about your project" intro="Tell us what you want to achieve and we will suggest a next step.">
      <div className="split top">
        <ul className="info">
          <li><Mail />{EMAIL}</li><li><Phone />+92 51 000 0000</li><li><MapPin />Rawalpindi, Pakistan</li>
        </ul>
        <form className="panel" onSubmit={submit} noValidate>
          {Object.keys(empty).map(key => {
            const Field = key === 'message' ? 'textarea' : 'input'
            const extra = key === 'message' ? { rows: 5 } : { type: key === 'email' ? 'email' : 'text' }
            return <label key={key}>{key[0].toUpperCase() + key.slice(1)}
              <Field {...extra} value={form[key]} aria-invalid={!!errors[key]}
                onChange={e => { setForm({ ...form, [key]: e.target.value }); setSent(false) }} />
              {errors[key] && <small role="alert">{errors[key]}</small>}
            </label>
          })}
          <button className="btn">Send message</button>
          {sent && <p role="status">Your email app should open with the message ready. Press send there to finish.</p>}
        </form>
      </div>
    </Section>
  )
}
