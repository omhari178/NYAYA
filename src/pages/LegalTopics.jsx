import { useNavigate } from 'react-router-dom'
import './LegalTopics.css'

const legalTopics = [
  {
    id: 'cyber-crime',
    icon: '💻',
    title: 'Cyber Crime',
    description: 'Online fraud, hacking, identity theft, cyberbullying',
    color: '#3b82f6'
  },
  {
    id: 'women-safety',
    icon: '👩',
    title: 'Women Safety',
    description: 'Harassment, domestic violence, workplace safety',
    color: '#ec4899'
  },
  {
    id: 'consumer-complaints',
    icon: '🛒',
    title: 'Consumer Complaints',
    description: 'Product defects, service issues, refund disputes',
    color: '#10b981'
  },
  {
    id: 'tenant-landlord',
    icon: '🏠',
    title: 'Tenant & Landlord',
    description: 'Rent disputes, eviction, security deposit issues',
    color: '#f59e0b'
  },
  {
    id: 'college-harassment',
    icon: '🎓',
    title: 'College Harassment',
    description: 'Ragging, discrimination, unfair treatment',
    color: '#8b5cf6'
  }
]

function LegalTopics() {
  const navigate = useNavigate()

  return (
    <div className="legal-topics-page">
      <div className="topics-container">
        <header className="topics-header">
          <h1>Legal Topics</h1>
          <p>Select a category to get structured legal guidance</p>
        </header>

        <div className="topics-grid">
          {legalTopics.map((topic) => (
            <div
              key={topic.id}
              className="topic-card"
              onClick={() => navigate(`/topics/${topic.id}`)}
              style={{ borderTopColor: topic.color }}
            >
              <div className="topic-icon" style={{ color: topic.color }}>
                {topic.icon}
              </div>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
              <button className="topic-btn" style={{ background: topic.color }}>
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LegalTopics
