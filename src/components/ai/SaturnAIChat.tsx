'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { X, Send, Bot, Trash2, Sparkles } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant' | 'error'
  content: string
  timestamp: Date
}

const INTRO_MESSAGE: Message = {
  id: 'intro',
  role: 'assistant',
  content: "Hello! I'm SATURN AI. Tell me your vision, and let's build something extraordinary.",
  timestamp: new Date(),
}

const SUGGESTED_PROMPTS = [
  "What services do you offer?",
  "I need a restaurant menu",
  "Build my business website",
  "Tell me about pricing",
]

function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') return generateId()
  const key = 'saturn_chat_session'
  let id = sessionStorage.getItem(key)
  if (!id) {
    id = generateId()
    sessionStorage.setItem(key, id)
  }
  return id
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-violet-400 animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  )
}

export default function SaturnAIChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([INTRO_MESSAGE])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [sessionId, setSessionId] = useState<string>('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setSessionId(getOrCreateSessionId())
  }, [])

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [isOpen])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return

      const userMessage: Message = {
        id: generateId(),
        role: 'user',
        content: content.trim(),
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, userMessage])
      setInput('')
      setIsLoading(true)

      try {
        const allMessages = [...messages, userMessage].map((m) => ({
          role: m.role === 'error' ? 'assistant' : m.role,
          content: m.content,
        }))

        const res = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: allMessages, sessionId }),
        })

        if (!res.ok) throw new Error(`Request failed: ${res.status}`)

        const data = await res.json()
        const aiMessage: Message = {
          id: generateId(),
          role: 'assistant',
          content: data.message || data.content || 'I could not generate a response.',
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, aiMessage])
      } catch (err) {
        const errorMessage: Message = {
          id: generateId(),
          role: 'error',
          content: "Sorry, I'm having trouble connecting right now. Please try again shortly.",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, errorMessage])
      } finally {
        setIsLoading(false)
      }
    },
    [isLoading, messages, sessionId]
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  const clearConversation = () => {
    setMessages([INTRO_MESSAGE])
    const newId = generateId()
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('saturn_chat_session', newId)
    }
    setSessionId(newId)
  }

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {/* Panel */}
        <div
          className={`absolute bottom-16 right-0 transition-all duration-300 ease-out origin-bottom-right
            ${isOpen
              ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
            }
          `}
        >
          <div
            className="w-[380px] max-sm:w-[calc(100vw-3rem)] h-[520px] flex flex-col rounded-2xl shadow-2xl border border-white/10 overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(15,10,30,0.97) 0%, rgba(20,10,40,0.97) 100%)',
              backdropFilter: 'blur(20px)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <span className="text-white font-bold text-sm tracking-widest">SATURN AI</span>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs text-green-400">Online</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={clearConversation}
                  title="Clear conversation"
                  className="p-1.5 rounded-lg text-white/40 hover:text-white/80 hover:bg-white/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-white/40 hover:text-white/80 hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-white/10">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role !== 'user' && (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                      <Sparkles className="w-3 h-3 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] px-3 py-2 rounded-xl text-sm leading-relaxed
                      ${msg.role === 'user'
                        ? 'bg-gradient-to-br from-violet-600 to-purple-700 text-white rounded-br-sm'
                        : msg.role === 'error'
                        ? 'bg-red-900/40 border border-red-500/30 text-red-200 rounded-bl-sm'
                        : 'bg-white/8 border border-white/10 text-gray-200 rounded-bl-sm'
                      }
                    `}
                    style={msg.role !== 'user' ? { backdropFilter: 'blur(8px)' } : {}}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {/* Suggested prompts after intro only */}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => sendMessage(prompt)}
                      className="text-xs px-3 py-1.5 rounded-full border border-violet-500/40 text-violet-300 hover:bg-violet-500/20 hover:border-violet-400 transition-all duration-200"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {/* Typing indicator */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                    <Sparkles className="w-3 h-3 text-white" />
                  </div>
                  <div className="bg-white/8 border border-white/10 rounded-xl rounded-bl-sm" style={{ backdropFilter: 'blur(8px)' }}>
                    <TypingIndicator />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-white/10 flex gap-2"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask SATURN AI anything..."
                disabled={isLoading}
                className="flex-1 bg-white/8 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500/60 focus:bg-white/10 transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center hover:from-violet-500 hover:to-purple-600 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>
        </div>

        {/* Trigger Button */}
        <button
          onClick={() => setIsOpen((v) => !v)}
          className="relative w-14 h-14 rounded-full bg-gradient-to-br from-violet-600 to-purple-800 flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-transform duration-200"
          aria-label="Open SATURN AI Chat"
        >
          {/* Pulse ring */}
          <span className="absolute inset-0 rounded-full bg-violet-500/30 animate-ping" />
          <Bot className="w-6 h-6 text-white relative z-10" />
        </button>
      </div>
    </>
  )
}
