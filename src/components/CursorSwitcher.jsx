const MODES = [
  { id: 'ring', label: 'Ring' },
  { id: 'blob', label: 'Blob' },
  { id: 'trail', label: 'Trail' },
  { id: 'magnetic', label: 'Magnetic' },
  { id: 'text', label: 'Text' },
]

export default function CursorSwitcher({ mode, onChange }) {
  return (
    <div className="switcher" data-cursor="pick">
      <span className="switcher__label">cursor.mode</span>
      <div className="switcher__pills">
        {MODES.map((m) => (
          <button
            key={m.id}
            className={`switcher__pill ${mode === m.id ? 'is-active' : ''}`}
            onClick={() => onChange(m.id)}
            data-cursor={m.label}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  )
}
