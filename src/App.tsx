import { useState } from 'react'
import portrait from './assets/portrait-placeholder.png'

const fontOptions = [
  { id: 'space', label: 'Space Grotesk' },
  { id: 'ibm', label: 'IBM Plex Mono' },
  { id: 'courier', label: 'Courier Prime' },
]

const experience = [
  {
    period: 'Apr 2026 — Present',
    company: 'Line-Practice LLP',
    role: 'Technical Support Engineer',
  },
  {
    period: 'Jul 2025 — Sep 2025',
    company: 'Bekaidarova',
    role: 'AI Agents Specialist',
  },
]

function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 8h18v11H3V8Zm5 0V5h8v3M3 12h18" />
    </svg>
  )
}

function EducationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2.2V17c3.5 2.4 8.5 2.4 12 0v-5.8M22 9v7" />
    </svg>
  )
}

function SectionTitle({
  title,
  icon,
}: {
  title: string
  icon: React.ReactNode
}) {
  return (
    <>
      <h2>{title}</h2>
      <div className="database-title">
        <span className="section-icon">{icon}</span>
        <span>{title[0] + title.slice(1).toLowerCase()}</span>
      </div>
    </>
  )
}

function App() {
  const [font, setFont] = useState('space')

  return (
    <main className={`page font-${font}`}>
      <div className="font-switcher" aria-label="Font preview">
        <span>Font</span>
        {fontOptions.map((option) => (
          <button
            className={font === option.id ? 'active' : ''}
            key={option.id}
            onClick={() => setFont(option.id)}
            type="button"
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="content">
        <section className="hero" id="home">
          <div className="intro">
            <h2>Hi, I am Aibolat</h2>
            <p className="role">Technical Support Engineer</p>
            <p className="years">1+ Years</p>
          </div>

          <div className="portrait">
            <div className="portrait-circle">
              <img src={portrait} alt="Temporary portrait of Aibolat Ermekbay" />
            </div>
          </div>
        </section>

        <section className="cv-section" id="experience">
          <SectionTitle title="EXPERIENCE" icon={<BriefcaseIcon />} />
          <div className="database">
            <div className="group-row">
              <span className="caret">▼</span>
              <span className="group-label blue">Professional Experience</span>
              <span className="count">{experience.length}</span>
            </div>
            <div className="table-head experience-columns">
              <span>Aa&nbsp; Company</span>
              <span>Aa&nbsp; Position</span>
              <span>◷&nbsp; Period</span>
            </div>
            {experience.map((item) => (
              <div className="table-row experience-columns" key={item.company}>
                <span>{item.company}</span>
                <span>{item.role}</span>
                <span>{item.period}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section" id="education">
          <SectionTitle title="EDUCATION" icon={<EducationIcon />} />
          <div className="database">
            <div className="group-row">
              <span className="caret">▼</span>
              <span className="group-label yellow">Information Systems</span>
              <span className="count">2</span>
            </div>
            <div className="table-head education-columns">
              <span>Aa&nbsp; University</span>
              <span>Aa&nbsp; Degree</span>
              <span>◷&nbsp; Period</span>
            </div>
            <div className="table-row education-columns">
              <span>Esil University</span>
              <span>Master's degree</span>
              <span>2026 — 2028</span>
            </div>
            <div className="table-row education-columns">
              <span>L.N. Gumilyov ENU</span>
              <span>Bachelor's degree</span>
              <span>Graduating 2026</span>
            </div>
          </div>
        </section>

        <section className="cv-section contact-section" id="contact">
          <h2>CONTACT</h2>
          <div className="contact-line">
            <span>Astana, Kazakhstan</span>
            <a href="mailto:aibolatermekbay@internet.ru">
              aibolatermekbay@internet.ru
            </a>
            <a href="https://github.com/easouthpaw" target="_blank" rel="noreferrer">
              github.com/easouthpaw
            </a>
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
