import LawCard from './LawCard'
import './MessageBubble.css'

function MessageBubble({ message }) {
  const { type, content, data } = message

  if (type === 'user') {
    return (
      <div className="message-bubble user-message">
        <div className="message-content">{content}</div>
      </div>
    )
  }

  return (
    <div className="message-bubble ai-message">
      {data ? (
        <LawCard data={data} />
      ) : (
        <div className="message-content">{content}</div>
      )}
    </div>
  )
}

export default MessageBubble
