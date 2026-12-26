import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { useChatBot } from '../hooks/useChatBot'

const suggestions = ['Do you take walk-ins?', 'How do I book?', 'What suits a round face?']

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const { messages, loading, error, send } = useChatBot()
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' })
  }, [messages, loading, open])

  async function submit(text: string) {
    if (!text.trim() || loading) return
    setInput('')
    const sent = await send(text)
    if (!sent) setInput(current => current || text)
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    submit(input)
  }

  return (
    <>
      {open && (
        <section
          role="dialog"
          aria-label="Shop assistant"
          onKeyDown={e => e.key === 'Escape' && setOpen(false)}
          className="fixed bottom-24 right-4 z-50 flex h-[min(32rem,70dvh)] w-[calc(100vw-2rem)] max-w-sm flex-col border border-white/10 bg-ink text-white shadow-2xl shadow-black/60"
        >
          <header className="flex items-center justify-between bg-gold px-5 py-4 text-black">
            <h2 className="font-display text-xl font-bold">Ask the shop</h2>
            <Link
              to="/booking"
              onClick={() => setOpen(false)}
              className="bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-ink"
            >
              Book Now
            </Link>
          </header>

          <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            <p className="max-w-[85%] border-l-2 border-gold bg-white/5 px-4 py-3">
              Hey! Ask me about cuts, fades, beard care or booking.
            </p>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {suggestions.map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => submit(s)}
                    className="border border-white/30 px-3 py-2 text-xs transition-colors hover:border-gold hover:text-gold"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) => (
              <p
                key={i}
                className={`w-fit max-w-[85%] whitespace-pre-wrap break-words px-4 py-3 ${
                  m.role === 'user'
                    ? 'ml-auto bg-gold text-black'
                    : 'border-l-2 border-gold bg-white/5'
                }`}
              >
                {m.content}
              </p>
            ))}

            {loading && <p className="text-white/50">Typing…</p>}
            {error && <p role="alert" className="text-red-400">{error}</p>}
            <div ref={endRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex border-t border-white/10">
            <input
              autoFocus
              value={input}
              onChange={e => setInput(e.target.value)}
              maxLength={500}
              aria-label="Your message"
              placeholder="Type your question"
              className="min-w-0 flex-1 bg-[#1a1a1a] px-4 py-4 text-base text-white placeholder:text-white/40 focus:outline-2 focus:-outline-offset-2 focus:outline-gold"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-gold px-5 text-xs font-semibold uppercase tracking-widest text-black transition-colors hover:bg-white disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="fixed bottom-6 right-4 z-50 border border-gold bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-widest text-black transition-colors hover:bg-white"
      >
        {open ? 'Close' : 'Chat'}
      </button>
    </>
  )
}