import { useState } from 'react'
import './App.css'
import CustomCursor from './components/CustomCursor'
import CursorSwitcher from './components/CursorSwitcher'
import MagneticButton from './components/MagneticButton'

const GALLERY = [
  { title: 'Portfolio — Ova Studio', tag: 'view', year: '2026' },
  { title: 'Foxwise Restro — Ordering UI', tag: 'view', year: '2026' },
  { title: 'HMPK — Inventory ERP', tag: 'open', year: '2025' },
  { title: 'SmileSync — Patient Records', tag: 'open', year: '2025' },
]

const FEATURES = [
  {
    n: '01',
    title: 'Ring',
    body: 'A dot that leads and a soft ring that trails behind on a springy delay — the classic, dependable cursor.',
  },
  {
    n: '02',
    title: 'Blob',
    body: 'A gooey circle that stretches along your direction of travel and snaps back at rest.',
  },
  {
    n: '03',
    title: 'Trail',
    body: 'A short-lived stream of particles that fade out behind the pointer as it moves.',
  },
  {
    n: '04',
    title: 'Magnetic',
    body: 'A precision crosshair that locks onto buttons, which lean toward the pointer as it nears.',
  },
  {
    n: '05',
    title: 'Text',
    body: 'The cursor swaps for a pill-shaped label — "view", "open", "play" — over tagged elements.',
  },
]

const SNIPPET = `<CustomCursor mode="magnetic" />

<MagneticButton label="hire us">
  Let's talk
</MagneticButton>`

export default function App() {
  const [mode, setMode] = useState('ring')

  return (
    <div className="page">
      <CustomCursor mode={mode} />

      <header className="nav">
        <div className="nav__brand" data-cursor="hi">
          <span className="nav__mark" />
          Cursorly
        </div>
        <nav className="nav__links">
          <a href="#gallery" data-cursor="scroll">Gallery</a>
          <a href="#styles" data-cursor="scroll">Styles</a>
          <a href="#install" data-cursor="scroll">Install</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="hero__eyebrow">react cursor kit · framer-motion</p>
          <h1 className="hero__title">
            Give the pointer
            <br />
            something to <span className="hero__title--accent">do.</span>
          </h1>
          <p className="hero__sub">
            Five animated cursor styles for React, built as small, composable
            components. Swap the mode below — everything on this page reacts
            to it live.
          </p>

          <div className="hero__actions">
            <MagneticButton label="try it" className="btn btn--primary">
              Move your mouse around
            </MagneticButton>
            <a className="btn btn--ghost" href="#install" data-cursor="scroll">
              View setup →
            </a>
          </div>

          <CursorSwitcher mode={mode} onChange={setMode} />
        </section>

        <section className="showcase" id="styles">
          <h2 className="section-heading">
            <span className="section-heading__index">05 styles</span>
            Pick one, or ship all five
          </h2>
          <div className="feature-grid">
            {FEATURES.map((f) => (
              <button
                key={f.n}
                className={`feature-card ${mode === f.title.toLowerCase() ? 'is-active' : ''}`}
                onClick={() => setMode(f.title.toLowerCase())}
                data-cursor="apply"
              >
                <span className="feature-card__n">{f.n}</span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="gallery" id="gallery">
          <h2 className="section-heading">
            <span className="section-heading__index">gallery</span>
            Hover to see the "text" style in action
          </h2>
          <div className="gallery-grid">
            {GALLERY.map((g) => (
              <div className="gallery-card" key={g.title} data-cursor={g.tag}>
                <div className="gallery-card__plate" />
                <div className="gallery-card__meta">
                  <h3>{g.title}</h3>
                  <span>{g.year}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="install" id="install">
          <h2 className="section-heading">
            <span className="section-heading__index">install</span>
            Drop it into any page
          </h2>
          <div className="install-grid">
            <ol className="steps">
              <li>
                <strong>Copy the components.</strong>
                <span>
                  <code>CustomCursor.jsx</code>, <code>CursorSwitcher.jsx</code>{' '}
                  and <code>MagneticButton.jsx</code> from{' '}
                  <code>src/components</code>.
                </span>
              </li>
              <li>
                <strong>Install one dependency.</strong>
                <span>
                  <code>npm install framer-motion</code>
                </span>
              </li>
              <li>
                <strong>Mount it once.</strong>
                <span>Render it near the root of your app or layout.</span>
              </li>
              <li>
                <strong>Tag interactive elements.</strong>
                <span>
                  Add <code>data-cursor="label"</code> to anything the cursor
                  should react to.
                </span>
              </li>
            </ol>
            <pre className="code-block">
              <code>{SNIPPET}</code>
            </pre>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>Built with React + Vite + Framer Motion.</span>
        <span>Touch devices fall back to the native cursor automatically.</span>
      </footer>
    </div>
  )
}
