import { useState } from 'react'
import { sendChat } from '../services/chatService'
import type { Message } from '../types/chatbot'

export function useChatBot() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

 
  async function send(text: string): Promise<boolean> {
    const content = text.trim()
    if (!content || loading) return false

    const next: Message[] = [...messages, { role: 'user', content }]
    setMessages(next)
    setError('')
    setLoading(true)

    try {
      const reply = await sendChat(next)
      setMessages([...next, reply])
      return true
    } catch (err) {
      setMessages(messages)
    
      setError(
        err instanceof Error && err.name === 'Error'
          ? err.message
          : 'No connection to the shop. Press Send to try again.',
      )
      return false
    } finally {
      setLoading(false)
    }
  }

  return { messages, loading, error, send }
}