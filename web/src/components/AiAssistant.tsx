'use client'

import { useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'
import settings from '@/data/settings.json'

export default function AiAssistant({ dict, lang }: { dict: any, lang: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: dict.ai.greeting }
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return

    setMessages(prev => [...prev, { role: 'user', text: input }])

    // Simulate AI response
    setTimeout(() => {
        setMessages(prev => [...prev, {
            role: 'ai',
            text: lang === 'ar'
                ? `شكراً لتواصلك. سيقوم أحد ممثلي المبيعات بالرد عليك قريباً. يمكنك أيضاً الاتصال بنا مباشرة على ${settings.contact.phone}.`
                : `Thanks for reaching out. A sales representative will get back to you shortly. You can also call us directly at ${settings.contact.phone}.`
        }])
    }, 1000)

    setInput('')
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 ${lang === 'ar' ? 'left-6' : 'right-6'} bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition z-50 flex items-center gap-2`}
      >
        <MessageCircle size={24} />
        <span className="font-semibold hidden md:inline">{lang === 'ar' ? 'المساعد الذكي' : 'AI Assistant'}</span>
      </button>

      {isOpen && (
        <div className={`fixed bottom-24 ${lang === 'ar' ? 'left-6' : 'right-6'} w-80 md:w-96 bg-white rounded-xl shadow-2xl z-50 flex flex-col border border-gray-200 overflow-hidden`}>
          <div className="bg-blue-900 text-white p-4 flex justify-between items-center">
            <h3 className="font-bold flex items-center gap-2">
                <MessageCircle size={18} />
                {lang === 'ar' ? 'المساعد الذكي' : 'AI Assistant'}
            </h3>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded">
                <X size={18} />
            </button>
          </div>

          <div className="h-80 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-3">
            {messages.map((msg, idx) => (
                <div key={idx} className={`p-3 rounded-lg max-w-[80%] text-sm ${
                    msg.role === 'ai'
                        ? 'bg-white border border-gray-200 self-start text-gray-800'
                        : 'bg-blue-600 text-white self-end'
                }`}>
                    {msg.text}
                </div>
            ))}
          </div>

          <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={dict.ai.placeholder}
                className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
                onClick={handleSend}
                className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
            >
                <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
