import Head from 'next/head'
import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import Hero from '../components/Hero'
import ProjectCard from '../components/ProjectCard'

const projects = [
  {
    title: 'Responsive Landing (What I Know)',
    description: 'A clean, responsive landing page demonstrating HTML/CSS structure and accessibility.',
    tags: ['HTML', 'CSS', 'Responsive']
  },
  {
    title: 'React Refactor (What I Learned)',
    description: 'A React app where I refactored class components to hooks and improved state management.',
    tags: ['React', 'Hooks', 'Refactor']
  },
  {
    title: 'SaaS Dashboard (Aspirations)',
    description: 'Work in progress: dashboard with auth, charts and performance tweaks.',
    tags: ['Next.js', 'Auth', 'Performance']
  }
]

export default function Home() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState(null)
  const [isSending, setIsSending] = useState(false)
  const [theme, setTheme] = useState('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    emailjs.init('YOdG2zN_LDkxk-r6C')
    
    // Check for saved theme preference or default to 'light'
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
    setMounted(true)
  }, [])

  function toggleTheme() {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setIsSending(true)
    setStatus(null)
    try {
      await emailjs.send('service_selsr36', 'template_3fpeyzs', {
        name: name,
        email: email,
        message: message,
        to_email: 'sean.alvizo@urios.edu.ph'
      })
      setStatus({ ok: true, msg: 'Message sent successfully!' })
      setName('')
      setEmail('')
      setMessage('')
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus({ ok: false, msg: err.text || 'Failed to send message' })
    } finally {
      setIsSending(false)
    }
  }
  return (
    <div>
      <Head>
        <title>Portfolio — Sean Alvizo</title>
        <meta name="description" content="Portfolio of Sean Alvizo" />
      </Head>

      <main className="container">
        <div className="site-header">
          <img src="/sean.jpg" alt="Sean Alvizo" className="profile-photo" />
          <h2 className="site-name">Sean Alvizo</h2>
          <nav className="site-nav">
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          {mounted && (
            <button 
              className="theme-toggle" 
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          )}
        </div>
        <div id="home">
          <Hero
          hero="I am a frontend developer focused on building clean, accessible interfaces, learning full-stack Next.js."
          blurb="I build responsive UIs, refactor React apps for maintainability, and enjoy shipping polished user experiences."
          />
        </div>

        <section id="projects">
          <h2 className="section-title">Big Three Projects</h2>
          <div className="projects-grid">
            {projects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="section-title">Currently Learning</h2>
          <ul>
            <li>Next.js App Router & performance</li>
            <li>Accessibility (ARIA, semantic HTML)</li>
            <li>Testing (Jest, Playwright)</li>
          </ul>
        </section>

        <section id="contact">
          <h2 className="section-title">Contact</h2>
          {status && (
            <p className={status.ok ? 'success' : 'error'}>{status.msg}</p>
          )}
          <form onSubmit={handleSubmit} className="contact-form">
            <label>
              Name
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
            <label>
              Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>
            <label>
              Message
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} required />
            </label>
            <button type="submit" disabled={isSending}>{isSending ? 'Sending…' : 'Send Message'}</button>
          </form>
        </section>

      </main>

      <footer className="footer">Sean Alvizo — sean.alvizo@urios.edu.ph.</footer>

    </div>
  )
}
