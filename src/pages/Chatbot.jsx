import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

function Chatbot() {
  const { user } = useAuth()
  const [messages, setMessages] = useState([
    {
      type: 'ai',
      content: `Hello ${user?.name}! I'm NyayaAI, your legal assistant. How can I help you today?`
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSend = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = { type: 'user', content: input }
    setMessages([...messages, userMessage])
    setInput('')
    setLoading(true)

    setTimeout(() => {
      const aiResponse = {
        type: 'ai',
        content: 'This is a simulated response. In production, this will connect to your AI backend with RAG system for verified legal guidance based on Indian laws.'
      }
      setMessages(prev => [...prev, aiResponse])
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container-custom section-padding">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-primary-light p-6 text-white">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl">
                  🤖
                </div>
                <div>
                  <h2 className="text-2xl font-bold">NyayaAI Legal Assistant</h2>
                  <p className="text-blue-100">Ask me anything about Indian law</p>
                </div>
              </div>
            </div>

            <div className="h-[500px] overflow-y-auto p-6 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] p-4 rounded-2xl ${
                    msg.type === 'user' 
                      ? 'bg-gradient-to-r from-primary to-primary-light text-white rounded-br-sm' 
                      : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                  }`}>
                    <p className="leading-relaxed">{msg.content}</p>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 p-4 rounded-2xl rounded-bl-sm">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSend} className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex gap-4">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your legal question..."
                  className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-full focus:border-primary focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  className="btn-primary px-8 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Send →
                </button>
              </div>
            </form>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-2xl text-sm text-yellow-800">
            <strong>⚠️ Disclaimer:</strong> NyayaAI provides general legal information. This is not legal advice. Consult a qualified lawyer for specific legal matters.
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chatbot
