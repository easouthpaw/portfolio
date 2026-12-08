import portrait from './assets/portrait-placeholder.png'

const skills = [
  ['Go', 'Backend development'],
  ['Python', 'Development & automation'],
  ['Linux', 'System administration'],
  ['HTML / CSS', 'Web development'],
  ['JavaScript', 'Web development'],
  ['Git', 'Version control'],
  ['Computer Networks', 'Infrastructure'],
  ['Information Security', 'Systems audit'],
  ['AI Agents', 'Savvy platform'],
  ['CAD / BIM', 'Software support'],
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

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6h18v12H3V6Zm0 1 9 7 9-7" />
    </svg>
  )
}

function ToolIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14.5 6.5a4.8 4.8 0 0 0-6.2 6.2L3 18l3 3 5.3-5.3a4.8 4.8 0 0 0 6.2-6.2l-3 3-3-3 3-3Z" />
    </svg>
  )
}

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
  return (
    <main className="page">
      <nav className="rail" aria-label="Page sections">
        <a className="current" href="#home" aria-label="Home" />
        <a href="#skills" aria-label="Skills" />
        <a href="#experience" aria-label="Experience" />
        <a href="#education" aria-label="Education" />
        <a href="#contact" aria-label="Contact" />
      </nav>

      <div className="content">
        <h1>Aibolat Ermekbay Portfolio</h1>

        <section className="hero" id="home">
          <div className="intro">
            <h2>Hi, I am Aibolat</h2>
            <p className="role">Backend developer</p>
            <p className="years">1+ Years</p>
            <p className="summary">
              I build backend solutions, work with AI agents, and research the
              security of LLM-generated code.
            </p>
            <a className="contact-button" href="mailto:aibolatermekbay@internet.ru">
              <MailIcon />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="portrait">
            <div className="portrait-circle">
              <img src={portrait} alt="Temporary portrait of Aibolat Ermekbay" />
            </div>
          </div>
        </section>

        <section className="cv-section" id="skills">
          <SectionTitle title="SKILL SETS" icon={<ToolIcon />} />
          <div className="database">
            <div className="group-row">
              <span className="caret">▼</span>
              <span className="group-label">Programming Languages & Technologies</span>
              <span className="count">{skills.length}</span>
            </div>
            <div className="table-head skill-columns">
              <span>Aa&nbsp; Name</span>
              <span>◕&nbsp; Focus</span>
            </div>
            {skills.map(([name, focus]) => (
              <div className="table-row skill-columns" key={name}>
                <span>{name}</span>
                <span>{focus}</span>
              </div>
            ))}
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
