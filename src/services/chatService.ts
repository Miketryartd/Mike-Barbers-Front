import type { Message } from "../types/chatbot"

const API_URL = import.meta.env.VITE_API_URL ?? '/api'

export async function sendChat(messages: Message[]): Promise<Message> {
  const res = await fetch(`${API_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      messages: messages
        .slice(-8)
        .map(m => ({ ...m, content: m.content.slice(0, 2000) })),
    }),
    signal: AbortSignal.timeout(50_000),
  })

  if (res.status === 429) {
    throw new Error('Too many messages. Wait a minute, then press Send again.')
  }

  const data = await res.json().catch(() => null)

  if (!res.ok || typeof data?.reply !== 'string' || !data.reply) {
    throw new Error('Message not sent. Press Send to try again.')
  }

  return {
    role: 'assistant',
    content: data.reply,
    reasoning_details: data.reasoning_details ?? undefined,
  }
}