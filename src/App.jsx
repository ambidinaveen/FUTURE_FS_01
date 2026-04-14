import { useEffect, useState } from 'react'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

const education = [
  {
    title: 'B.Tech in Information Technology (2023-2027)',
    subtitle: 'TKR College of Engineering and Technology',
    score: 'CGPA: 7.53',
  },
  { title: 'Intermediate (MPC)', subtitle: '', score: 'Percentage: 64.7%' },
  { title: 'SSC', subtitle: '', score: 'Percentage: 83%' },
]

const projects = [
  {
    icon: 'QR',
    title: 'Edumanage Pro',
    description:
      'Student attendance system that combines QR scans, geolocation checks, and face recognition for secure attendance automation.',
    tech: 'MERN Stack, Geolocation API, Face Recognition',
    github: 'https://github.com/your-github-id/edumanage-pro',
    demo: 'https://demo-link.com/edumanage-pro',
  },
  {
    icon: 'AI',
    title: 'EchoVerse',
    description:
      'Web application that converts text into audiobook-style audio using IBM Granite model workflows and Hugging Face integrations.',
    tech: 'React.js, Node.js, IBM Granite, Hugging Face APIs',
    github: 'https://github.com/your-github-id/echoverse',
    demo: 'https://demo-link.com/echoverse',
  },
]

const skillGroups = [
  { title: 'Programming', skills: 'Java, JavaScript, SQL' },
  { title: 'Web', skills: 'React.js, Node.js' },
  { title: 'Databases', skills: 'MongoDB, MySQL' },
  { title: 'Concepts', skills: 'AI, Machine Learning' },
  { title: 'Soft Skills', skills: 'Leadership, Communication, Problem-solving' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show')
          }
        })
      },
      { threshold: 0.16 }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_15%,rgba(56,189,248,0.18),transparent_35%),radial-gradient(circle_at_85%_5%,rgba(59,130,246,0.2),transparent_32%),radial-gradient(circle_at_50%_90%,rgba(14,165,233,0.14),transparent_38%)]" />

      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <nav className="mx-auto flex w-[min(1120px,92vw)] items-center justify-between py-4">
          <a href="#home" className="rounded-xl bg-sky-500 px-3 py-2 font-black tracking-wide text-slate-950">
            AN
          </a>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 lg:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <span className="text-lg">☰</span>
          </button>

          <ul
            className={`absolute right-4 top-16 w-64 rounded-xl border border-slate-700 bg-slate-900 p-4 shadow-xl lg:static lg:flex lg:w-auto lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none ${
              menuOpen ? 'block' : 'hidden lg:flex'
            }`}
          >
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block py-1.5 text-sm font-semibold text-slate-300 transition hover:text-sky-300"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="home">
        <section className="mx-auto grid w-[min(1120px,92vw)] gap-8 py-20 lg:grid-cols-[1.3fr_1fr] lg:py-28">
          <div className="reveal">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
              B.Tech Information Technology Student
            </p>
            <h1 className="font-['Sora',sans-serif] text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Ambidi Naveen
            </h1>
            <p className="mt-4 text-lg font-semibold text-slate-300">
              Aspiring Software Developer | AI &amp; Web Enthusiast
            </p>
            <p className="mt-5 max-w-2xl text-slate-300/95">
              Passionate about creating practical technology products that blend
              full-stack engineering with AI capabilities. I enjoy turning ideas
              into polished applications that solve real user problems.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">View Projects</a>
              <a href="#contact" className="btn-outline">Contact Me</a>
              <a href="/Ambidi_Naveen_Resume.txt" download className="btn-dark">
                Download Resume
              </a>
            </div>

            <div className="mt-7 flex gap-3 text-sm font-semibold">
              <a
                href="https://github.com/your-github-id"
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/naveen-ambidi-8199173a0"
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
              >
                LinkedIn
              </a>
              <a href="mailto:naveenambidi@gmail.com" className="social-chip">Email</a>
            </div>
          </div>

          <aside className="reveal rounded-2xl border border-slate-700/80 bg-slate-900/70 p-6 shadow-2xl shadow-sky-950/20">
            <h2 className="font-['Sora',sans-serif] text-xl font-bold">Quick Highlights</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2"><span className="text-sky-300">●</span>AI + web-based real-world projects</li>
              <li className="flex items-start gap-2"><span className="text-sky-300">●</span>B.Tech IT (2023-2027) at TKR College</li>
              <li className="flex items-start gap-2"><span className="text-sky-300">●</span>Focused on job-ready full-stack skills</li>
            </ul>
          </aside>
        </section>

        <section id="about" className="section-wrap reveal">
          <h2 className="section-title">About Me</h2>
          <p className="section-text">
            I am an IT student at TKR College of Engineering and Technology with
            strong interest in Artificial Intelligence, Machine Learning, and Full
            Stack Development. My goal is to build scalable digital products and
            contribute to impactful software teams.
          </p>
        </section>

        <section id="education" className="section-wrap reveal">
          <h2 className="section-title">Education</h2>
          <div className="mt-5 grid gap-4">
            {education.map((item) => (
              <article key={item.title} className="card">
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                {item.subtitle ? <p className="text-slate-300">{item.subtitle}</p> : null}
                <p className="mt-1 font-semibold text-sky-300">{item.score}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section-wrap reveal">
          <h2 className="section-title">Projects</h2>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="card transition hover:-translate-y-1 hover:border-sky-400/60">
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sm font-bold text-sky-200">
                  {project.icon}
                </div>
                <h3 className="text-lg font-bold text-white">{project.title}</h3>
                <p className="mt-2 text-slate-300">{project.description}</p>
                <p className="mt-3 text-sm text-slate-400">
                  <span className="font-semibold text-sky-300">Tech:</span> {project.tech}
                </p>
                <div className="mt-4 flex gap-4 text-sm font-bold text-sky-300">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section-wrap reveal">
          <h2 className="section-title">Skills</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <article key={group.title} className="card">
                <h3 className="font-bold text-white">{group.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{group.skills}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section-wrap reveal">
          <h2 className="section-title">Internship Experience</h2>
          <article className="card mt-5">
            <h3 className="text-lg font-bold text-white">Web Development Intern (MERN Stack)</h3>
            <p className="mt-2 text-slate-300">
              Built full-stack applications using MongoDB, Express.js, React.js,
              and Node.js. Worked on frontend usability, backend APIs, and
              database-connected modules for production-style workflows.
            </p>
          </article>
        </section>

        <section id="certifications" className="section-wrap reveal">
          <h2 className="section-title">Certifications</h2>
          <ul className="mt-5 grid gap-3">
            <li className="card">Generative AI - IBM SkillsBuild</li>
            <li className="card">Artificial Intelligence - Accenture</li>
            <li className="card">AI for Business - HP LIFE</li>
          </ul>
        </section>

        <section id="contact" className="section-wrap reveal pb-20">
          <h2 className="section-title">Contact</h2>
          <div className="mt-5 grid gap-3 text-sm font-semibold text-sky-200">
            <a href="tel:+916301763220" className="card-link">Phone: +91 63017 63220</a>
            <a href="mailto:naveenambidi@gmail.com" className="card-link">Email: naveenambidi@gmail.com</a>
            <a
              href="https://www.linkedin.com/in/naveen-ambidi-8199173a0"
              target="_blank"
              rel="noopener noreferrer"
              className="card-link"
            >
              LinkedIn: naveen-ambidi-8199173a0
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-400">
        © 2026 Ambidi Naveen. Built with React and Tailwind CSS.
      </footer>
    </div>
  )
}

export default App
