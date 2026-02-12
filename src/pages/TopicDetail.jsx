import { useParams, useNavigate } from 'react-router-dom'
import LawCard from '../components/LawCard'
import './TopicDetail.css'

const topicData = {
  'cyber-crime': {
    title: 'Cyber Crime',
    icon: '💻',
    color: '#3b82f6',
    sections: [
      {
        section: 'Section 66C - IT Act, 2000',
        explanation: 'Identity theft and punishment for identity theft. Using password or digital signature of another person fraudulently is punishable with imprisonment up to 3 years and fine up to ₹1 lakh.',
        steps: [
          'Report to Cyber Crime Portal (cybercrime.gov.in)',
          'File FIR at nearest police station',
          'Preserve all digital evidence (screenshots, emails, messages)',
          'Contact your bank immediately if financial fraud',
          'Consult a cyber law expert'
        ],
        confidence: 92
      },
      {
        section: 'Section 66D - IT Act, 2000',
        explanation: 'Cheating by personation using computer resources. Punishment includes imprisonment up to 3 years and fine up to ₹1 lakh.',
        steps: [
          'Document all fraudulent communications',
          'Report to National Cyber Crime Reporting Portal',
          'File complaint with local police',
          'Inform affected parties immediately',
          'Seek legal counsel for recovery'
        ],
        confidence: 90
      }
    ]
  },
  'women-safety': {
    title: 'Women Safety',
    icon: '👩',
    color: '#ec4899',
    sections: [
      {
        section: 'Section 354 - IPC',
        explanation: 'Assault or criminal force to woman with intent to outrage her modesty. Punishment includes imprisonment up to 2 years or fine or both.',
        steps: [
          'Call Women Helpline: 181 (24x7)',
          'File FIR immediately at nearest police station',
          'Seek medical examination if required',
          'Contact NGOs like Shakti Shalini, Sneha',
          'Legal aid available through District Legal Services Authority'
        ],
        confidence: 95
      },
      {
        section: 'Sexual Harassment at Workplace Act, 2013',
        explanation: 'Every organization with 10+ employees must have Internal Complaints Committee (ICC). Complaints must be filed within 3 months of incident.',
        steps: [
          'File written complaint with ICC',
          'If no ICC, approach Local Complaints Committee',
          'Document all incidents with dates and witnesses',
          'ICC must complete inquiry within 90 days',
          'Appeal to court if unsatisfied with ICC decision'
        ],
        confidence: 93
      }
    ]
  },
  'consumer-complaints': {
    title: 'Consumer Complaints',
    icon: '🛒',
    color: '#10b981',
    sections: [
      {
        section: 'Consumer Protection Act, 2019',
        explanation: 'Consumers have right to file complaints for defective goods, deficient services, unfair trade practices, and misleading advertisements.',
        steps: [
          'Gather all purchase documents (bills, receipts, warranty)',
          'Send legal notice to seller/service provider',
          'File complaint on National Consumer Helpline: 1800-11-4000',
          'Approach District Consumer Forum (claims up to ₹1 crore)',
          'Online filing available at edaakhil.nic.in'
        ],
        confidence: 88
      }
    ]
  },
  'tenant-landlord': {
    title: 'Tenant & Landlord',
    icon: '🏠',
    color: '#f59e0b',
    sections: [
      {
        section: 'Rent Control Act & Transfer of Property Act',
        explanation: 'Governs rental agreements, eviction procedures, and security deposit returns. Landlord cannot forcefully evict without proper legal notice.',
        steps: [
          'Always have written rental agreement',
          'Send legal notice for disputes (security deposit, repairs)',
          'Approach Rent Control Court for eviction issues',
          'Document all communications and payments',
          'Seek mediation before court proceedings'
        ],
        confidence: 85
      }
    ]
  },
  'college-harassment': {
    title: 'College Harassment',
    icon: '🎓',
    color: '#8b5cf6',
    sections: [
      {
        section: 'UGC Regulations on Ragging, 2009',
        explanation: 'Ragging is a criminal offense. Institutions must have Anti-Ragging Committee and Squad. Punishment includes expulsion and imprisonment up to 3 years.',
        steps: [
          'Report to Anti-Ragging Helpline: 1800-180-5522',
          'File complaint on antiragging.in',
          'Inform college Anti-Ragging Committee',
          'File FIR if physical harm or threat',
          'Contact UGC for institutional action'
        ],
        confidence: 94
      }
    ]
  }
}

function TopicDetail() {
  const { topicId } = useParams()
  const navigate = useNavigate()
  const topic = topicData[topicId]

  if (!topic) {
    return <div>Topic not found</div>
  }

  return (
    <div className="topic-detail-page">
      <div className="topic-detail-container">
        <button className="back-btn" onClick={() => navigate('/topics')}>
          ← Back to Topics
        </button>

        <header className="topic-detail-header" style={{ borderColor: topic.color }}>
          <div className="topic-detail-icon" style={{ color: topic.color }}>
            {topic.icon}
          </div>
          <h1>{topic.title}</h1>
          <p>Structured Legal Guidance & Steps</p>
        </header>

        <div className="sections-container">
          {topic.sections.map((section, index) => (
            <div key={index} className="section-wrapper">
              <LawCard data={section} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TopicDetail
