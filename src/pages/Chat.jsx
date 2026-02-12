import { useState } from 'react'
import ChatWindow from '../components/ChatWindow'
import InputBox from '../components/InputBox'
import './Chat.css'

const sampleTopics = [
  '🏠 Property Disputes',
  '👨‍👩‍👧 Family Law',
  '💼 Employment Rights',
  '🚗 Traffic Violations',
  '📄 Consumer Rights',
  '🏢 Business Law',
]

function Chat() {
  const [messages, setMessages] = useState([])

  const handleSend = (text) => {
    const userMessage = { type: 'user', content: text }
    setMessages([...messages, userMessage])

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        type: 'ai',
        data: {
          section: 'Section 420 - Indian Penal Code',
          explanation: 'This section deals with cheating and dishonestly inducing delivery of property. It is a cognizable and non-bailable offense with imprisonment up to 7 years and fine.',
          steps: [
            'File a complaint at the nearest police station',
            'Gather all relevant documents and evidence',
            'Consult with a criminal lawyer',
            'Follow up on the investigation progress'
          ],
          confidence: 85
        }
      }
      setMessages(prev => [...prev, aiResponse])
    }, 1000)
  }

  const handleTopicClick = (topic) => {
    handleSend(`Tell me about ${topic}`)
  }

  return (
    <div className="chat-page">
      <aside className="sidebar">
        <h3 className="sidebar-title">Legal Topics</h3>
        <ul className="topics-list">
          {sampleTopics.map((topic, index) => (
            <li key={index} className="topic-item" onClick={() => handleTopicClick(topic)}>
              {topic}
            </li>
          ))}
        </ul>
      </aside>
      <main className="chat-main">
        <ChatWindow messages={messages} />
        <InputBox onSend={handleSend} />
      </main>
    </div>
  )
}

export default Chat
