const skills = [
  { name: 'Go / Backend', level: 'Основной стек' },
  { name: 'Python', level: 'Разработка и автоматизация' },
  { name: 'Linux / Networks', level: 'Администрирование' },
  { name: 'AI Agents', level: 'Проектирование и внедрение' },
]

const experience = [
  {
    date: '2026 — сейчас',
    role: 'Инженер технической поддержки',
    company: 'ТОО «Лайн-Практик»',
    description:
      'Развёртывание и сопровождение инженерных САПР/BIM-систем, диагностика и решение технических проблем.',
  },
  {
    date: '2025',
    role: 'Специалист по AI-агентам',
    company: 'ИП «Бекайдарова»',
    description:
      'Проектирование AI-агентов, автоматизация бизнес-процессов и оптимизация баз знаний.',
  },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6.5h18v12H3zM3 7l9 7 9-7" />
    </svg>
  )
}

function App() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="В начало">
          AE<span>.</span>
        </a>
        <nav className="top-nav" aria-label="Главная навигация">
          <a href="#about">Обо мне</a>
          <a href="#skills">Навыки</a>
          <a href="#experience">Опыт</a>
        </nav>
        <a className="header-contact" href="mailto:aibolatermekbay@internet.ru">
          Связаться
          <ArrowIcon />
        </a>
      </header>

      <aside className="side-nav" aria-label="Навигация по разделам">
        <a className="active" href="#home" aria-label="Главная" />
        <a href="#about" aria-label="Обо мне" />
        <a href="#skills" aria-label="Навыки" />
        <a href="#experience" aria-label="Опыт" />
        <a href="#contact" aria-label="Контакты" />
      </aside>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <p className="hero-kicker">Привет, я Айболат</p>
          <h1>
            Backend
            <br />
            Developer<span>.</span>
          </h1>
          <p className="hero-role">Go · Python · AI Systems</p>
          <p className="hero-description">
            Создаю backend-решения, внедряю AI-агентов и исследую безопасность
            программного кода.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="mailto:aibolatermekbay@internet.ru">
              <MailIcon />
              Написать мне
            </a>
            <a
              className="text-link"
              href="https://github.com/easouthpaw"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <ArrowIcon />
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Место для портрета">
          <div className="sun-circle" />
          <div className="portrait-placeholder">
            <span>AE</span>
            <small>portrait</small>
          </div>
          <p className="visual-note">ASTANA · KAZAKHSTAN</p>
          <div className="orbit-label">OPEN TO WORK</div>
        </div>

        <a className="scroll-cue" href="#about">
          <span>Прокрутить</span>
          <i />
        </a>
      </section>

      <section className="about section-shell" id="about">
        <div className="section-heading">
          <p>01 / Обо мне</p>
          <h2>
            Системный подход
            <br />
            к технологиям<span>.</span>
          </h2>
        </div>
        <div className="about-copy">
          <p className="about-lead">
            Я специалист по информационным системам из Астаны. Работаю на
            пересечении backend-разработки, AI и информационной безопасности.
          </p>
          <p>
            Сейчас развиваюсь в Go и исследую автоматизированный анализ
            безопасности кода, сгенерированного языковыми моделями.
          </p>
          <div className="quick-facts">
            <div>
              <strong>4</strong>
              <span>основных направления</span>
            </div>
            <div>
              <strong>5+</strong>
              <span>профессиональных сертификатов</span>
            </div>
          </div>
        </div>
      </section>

      <section className="skills section-shell" id="skills">
        <div className="section-heading compact">
          <p>02 / Навыки</p>
          <h2>Что я использую<span>.</span></h2>
        </div>
        <div className="skill-list">
          {skills.map((skill, index) => (
            <article className="skill-row" key={skill.name}>
              <span className="skill-number">0{index + 1}</span>
              <h3>{skill.name}</h3>
              <p>{skill.level}</p>
              <ArrowIcon />
            </article>
          ))}
        </div>
      </section>

      <section className="experience section-shell" id="experience">
        <div className="section-heading compact">
          <p>03 / Опыт</p>
          <h2>Где я работал<span>.</span></h2>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.company}>
              <p className="timeline-date">{item.date}</p>
              <div>
                <h3>{item.role}</h3>
                <p className="timeline-company">{item.company}</p>
              </div>
              <p className="timeline-description">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact section-shell" id="contact">
        <p className="contact-kicker">04 / Контакты</p>
        <div className="contact-content">
          <h2>
            Давайте создадим
            <br />
            что-то полезное<span>.</span>
          </h2>
          <a href="mailto:aibolatermekbay@internet.ru">
            aibolatermekbay@internet.ru
            <ArrowIcon />
          </a>
        </div>
        <footer>
          <span>© 2026 Айболат Ермекбай</span>
          <a href="https://github.com/easouthpaw" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <span>Астана, Казахстан</span>
        </footer>
      </section>
    </main>
  )
}

export default App
