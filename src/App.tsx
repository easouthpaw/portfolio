import { useState } from 'react'

const concepts = [
  {
    id: 'editorial',
    number: '01',
    name: 'Editorial CV',
    note: 'Спокойно · профессионально · универсально',
  },
  {
    id: 'dossier',
    number: '02',
    name: 'Technical Dossier',
    note: 'Технологично · системно · нишево',
  },
  {
    id: 'swiss',
    number: '03',
    name: 'Swiss Grid',
    note: 'Смело · типографично · заметно',
  },
]

function EditorialPreview() {
  return (
    <div className="preview editorial-preview">
      <div className="editorial-top">
        <span>Астана, Казахстан</span>
        <span>Портфолио · 2026</span>
      </div>

      <header className="editorial-hero">
        <p className="eyebrow">Backend developer</p>
        <h2>
          Айболат
          <br />
          Ермекбай
        </h2>
        <p className="editorial-intro">
          Разрабатываю backend-системы, внедряю AI-агентов и исследую
          безопасность кода.
        </p>
      </header>

      <div className="editorial-rule" />

      <section className="editorial-section">
        <p className="section-label">01 / Опыт</p>
        <div>
          <article>
            <p className="job-meta">2026 — сейчас</p>
            <h3>Инженер технической поддержки</h3>
            <p>Лайн-Практик · САПР/BIM-системы</p>
          </article>
          <article>
            <p className="job-meta">2025</p>
            <h3>Специалист по AI-агентам</h3>
            <p>Проектирование и внедрение автоматизаций</p>
          </article>
        </div>
      </section>

      <div className="editorial-skills">
        <span>GO</span>
        <span>PYTHON</span>
        <span>LINUX</span>
        <span>SECURITY</span>
      </div>
    </div>
  )
}

function DossierPreview() {
  return (
    <div className="preview dossier-preview">
      <div className="dossier-status">
        <span className="status-dot" />
        AVAILABLE FOR OPPORTUNITIES
        <span>AST / UTC+5</span>
      </div>

      <header className="dossier-hero">
        <p>// PROFILE_001</p>
        <h2>AIBOLAT<br />ERMEKBAY</h2>
        <div className="dossier-role">
          <span>BACKEND</span>
          <span>AI SYSTEMS</span>
          <span>SECURITY</span>
        </div>
      </header>

      <section className="dossier-console">
        <p><span>$</span> cat profile.txt</p>
        <p className="console-result">
          Go-разработчик и специалист по информационным системам. Создаю
          надёжные решения на пересечении backend, AI и security.
        </p>
      </section>

      <section className="dossier-grid">
        <div>
          <p className="dossier-label">STACK</p>
          <p>Go / Python</p>
          <p>Linux / Git</p>
          <p>Networks / AI</p>
        </div>
        <div>
          <p className="dossier-label">CURRENT</p>
          <p>Line-Practice</p>
          <p>Esil University</p>
          <p>Astana, KZ</p>
        </div>
      </section>

      <div className="dossier-footer">
        <span>github.com/easouthpaw</span>
        <span>SYS.ONLINE</span>
      </div>
    </div>
  )
}

function SwissPreview() {
  return (
    <div className="preview swiss-preview">
      <div className="swiss-top">
        <span>PORTFOLIO</span>
        <span>ASTANA / KZ</span>
      </div>

      <header className="swiss-hero">
        <p className="swiss-index">01—26</p>
        <h2>
          AIBOLAT
          <br />
          ERMEKBAY
        </h2>
        <div className="swiss-blue-block">BE</div>
      </header>

      <section className="swiss-about">
        <p className="swiss-title">BACKEND / AI / SECURITY</p>
        <p>
          Строю системы, автоматизирую процессы и исследую безопасность
          программного кода.
        </p>
      </section>

      <section className="swiss-bottom">
        <div className="swiss-year">2026</div>
        <div>
          <p>GO DEVELOPER</p>
          <p>INFORMATION SYSTEMS</p>
          <p>OPEN TO WORK</p>
        </div>
      </section>
    </div>
  )
}

function App() {
  const [selected, setSelected] = useState('editorial')

  return (
    <main className="showcase">
      <header className="showcase-header">
        <div>
          <p className="showcase-kicker">Черновые направления</p>
          <h1>Три характера<br />одного портфолио</h1>
        </div>
        <div className="showcase-description">
          <p>
            Это быстрые визуальные эскизы, а не финальные страницы. Выберите
            направление, которое ближе по настроению.
          </p>
          <div className="legend">
            <span><i className="legend-dot active-dot" /> выбран</span>
            <span><i className="legend-dot" /> вариант</span>
          </div>
        </div>
      </header>

      <section className="concept-grid" aria-label="Варианты дизайна">
        {concepts.map((concept) => (
          <article
            className={`concept-card ${selected === concept.id ? 'selected' : ''}`}
            key={concept.id}
          >
            <button
              className="concept-heading"
              onClick={() => setSelected(concept.id)}
              aria-pressed={selected === concept.id}
            >
              <span className="concept-number">{concept.number}</span>
              <span>
                <strong>{concept.name}</strong>
                <small>{concept.note}</small>
              </span>
              <span className="select-mark">
                {selected === concept.id ? 'Выбрано' : 'Выбрать'}
              </span>
            </button>

            {concept.id === 'editorial' && <EditorialPreview />}
            {concept.id === 'dossier' && <DossierPreview />}
            {concept.id === 'swiss' && <SwissPreview />}
          </article>
        ))}
      </section>

      <footer className="showcase-footer">
        <p>
          Сейчас выбран: <strong>{concepts.find((item) => item.id === selected)?.name}</strong>
        </p>
        <p>После выбора доработаем структуру, цвета и контент.</p>
      </footer>
    </main>
  )
}

export default App
