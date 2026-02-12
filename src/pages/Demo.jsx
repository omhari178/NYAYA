import { useState } from 'react'
import LawCard from '../components/LawCard'
import './Demo.css'

const demoScenarios = [
  {
    title: '💻 Online Shopping Fraud',
    question: 'I paid for a product online but never received it',
    response: {
      section: 'Consumer Protection Act, 2019 & IT Act, 2000',
      explanation: 'Online shopping fraud falls under consumer rights violation and cyber crime. You have the right to file a complaint and seek refund or replacement. E-commerce platforms are liable for seller misconduct.',
      steps: [
        'Contact customer support and raise a complaint',
        'File complaint on National Consumer Helpline: 1800-11-4000',
        'Report to Cyber Crime Portal: cybercrime.gov.in',
        'Dispute transaction with your bank/payment gateway',
        'File case in Consumer Forum if amount exceeds ₹10,000'
      ],
      confidence: 90
    }
  },
  {
    title: '🏠 Security Deposit Not Returned',
    question: 'Landlord refusing to return security deposit after vacating',
    response: {
      section: 'Rent Control Act & Transfer of Property Act',
      explanation: 'Landlord must return security deposit within agreed timeframe (usually 30-45 days). Deductions are allowed only for damages beyond normal wear and tear. Unjustified retention is illegal.',
      steps: [
        'Send legal notice demanding deposit return',
        'Provide proof of property condition at move-out',
        'File complaint in Rent Control Court',
        'Approach Consumer Forum for service deficiency',
        'Claim interest on delayed payment (usually 10% per annum)'
      ],
      confidence: 87
    }
  },
  {
    title: '👩 Workplace Harassment',
    question: 'Facing inappropriate behavior and comments at workplace',
    response: {
      section: 'Sexual Harassment at Workplace Act, 2013',
      explanation: 'Every organization with 10+ employees must have Internal Complaints Committee (ICC). Harassment includes unwelcome physical contact, remarks, demands, or showing pornography. Complaint must be filed within 3 months.',
      steps: [
        'Document all incidents with dates, times, witnesses',
        'File written complaint with ICC immediately',
        'If no ICC, approach Local Complaints Committee',
        'ICC must complete inquiry within 90 days',
        'File FIR if physical assault or threat involved'
      ],
      confidence: 94
    }
  },
  {
    title: '🎓 College Ragging Incident',
    question: 'Being forced to perform humiliating tasks by seniors',
    response: {
      section: 'UGC Regulations on Ragging, 2009',
      explanation: 'Ragging is a criminal offense punishable with expulsion and imprisonment up to 3 years. Institutions must have Anti-Ragging Committee. Even verbal abuse and teasing constitute ragging.',
      steps: [
        'Call Anti-Ragging Helpline: 1800-180-5522 (24x7)',
        'File online complaint on antiragging.in',
        'Report to college Anti-Ragging Committee immediately',
        'File FIR at nearest police station',
        'Contact UGC for institutional action if college ignores'
      ],
      confidence: 96
    }
  }
]

function Demo() {
  const [selectedScenario, setSelectedScenario] = useState(null)

  return (
    <div className="demo-page">
      <div className="demo-container">
        <header className="demo-header">
          <h1>Demo Scenarios</h1>
          <p>Explore how NyayaAI responds to common legal situations</p>
        </header>

        <div className="demo-content">
          <aside className="scenarios-sidebar">
            <h3>Select a Scenario</h3>
            <div className="scenarios-list">
              {demoScenarios.map((scenario, index) => (
                <button
                  key={index}
                  className={`scenario-button ${selectedScenario === index ? 'active' : ''}`}
                  onClick={() => setSelectedScenario(index)}
                >
                  {scenario.title}
                </button>
              ))}
            </div>
          </aside>

          <main className="demo-main">
            {selectedScenario !== null ? (
              <div className="demo-response">
                <div className="user-question">
                  <strong>Question:</strong> {demoScenarios[selectedScenario].question}
                </div>
                <div className="ai-response">
                  <LawCard data={demoScenarios[selectedScenario].response} />
                </div>
              </div>
            ) : (
              <div className="demo-placeholder">
                <span className="placeholder-icon">👈</span>
                <h3>Select a scenario to see the AI response</h3>
                <p>Choose from the common legal situations on the left</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default Demo
