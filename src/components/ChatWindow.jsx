import { useRef, useEffect } from 'react'
import MessageBubble from './MessageBubble'
import './ChatWindow.css'

function ChatWindow({ messages }) {
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="chat-window">
      {messages.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">💬</span>
          <h3>Start a conversation</h3>
          <p>Ask any legal question to get started</p>
        </div>
      ) : (
        messages.map((msg, index) => (
          <MessageBubble key={index} message={msg} />
        ))
      )}
      <div ref={messagesEndRef} />
    </div>
  )
}

export default ChatWindow
