import { useMemo, useState } from 'react'
import { renderAsciiStyles, STYLE_OPTIONS } from './asciiStyles'

async function copyText(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value)
    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = value
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'absolute'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

function App() {
  const [input, setInput] = useState('ascii logo')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const styles = useMemo(() => renderAsciiStyles(input), [input])

  async function onCopy(id: string, art: string) {
    try {
      await copyText(art)
      setCopiedId(id)
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current))
      }, 1200)
    } catch (error) {
      console.error('Copy failed', error)
      setCopiedId(null)
    }
  }

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-6 pb-10 pt-8 sm:px-8">
        <header className="mb-8 space-y-4">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
            Vite + TypeScript + Tailwind v4
          </p>
          <h1 className="font-display text-3xl tracking-tight sm:text-5xl">
            ASCII Style Lab
          </h1>
          <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Type once, preview in {STYLE_OPTIONS.length} FIGlet styles instantly.
          </p>
        </header>

        <section className="mb-8 rounded-2xl border border-black/10 bg-white/75 p-4 shadow-[0_16px_44px_-34px_rgba(10,18,40,0.45)] backdrop-blur-sm sm:p-6">
          <label
            htmlFor="text-input"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]"
          >
            Enter text
          </label>
          <input
            id="text-input"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Type your logo..."
            className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-lg text-[var(--ink)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[color:var(--accent-soft)]"
          />
          <p className="mt-2 text-xs text-[var(--muted)]">
            Rendering updates as you type.
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          {styles.map((style) => (
            <article
              key={style.id}
              className="rounded-2xl border border-black/10 bg-white/70 p-4 shadow-[0_10px_30px_-24px_rgba(12,20,36,0.45)] backdrop-blur-sm"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="font-display text-lg tracking-tight text-[var(--ink)]">
                  {style.label}
                </h2>
                <button
                  type="button"
                  onClick={() => onCopy(style.id, style.art)}
                  className="rounded-lg border border-black/10 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {copiedId === style.id ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="ascii-panel overflow-x-auto whitespace-pre font-mono text-[11px] leading-tight text-[var(--ink)]">
                {style.art}
              </pre>
            </article>
          ))}
        </section>
      </div>
    </main>
  )
}

export default App
