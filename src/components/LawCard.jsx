import ConfidenceBadge from './ConfidenceBadge'
import DisclaimerFooter from './DisclaimerFooter'
import './LawCard.css'

function LawCard({ data }) {
  const { section, explanation, steps, confidence } = data

  return (
    <div className="law-card">
      <div className="law-card-header">
        <h3 className="section-title">{section}</h3>
        <ConfidenceBadge score={confidence} />
      </div>
      
      <div className="law-card-body">
        <div className="explanation-section">
          <h4>📋 Explanation</h4>
          <p>{explanation}</p>
        </div>

        {steps && steps.length > 0 && (
          <div className="steps-section">
            <h4>✅ Steps to Take</h4>
            <ol>
              {steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
        )}
      </div>

      <DisclaimerFooter />
    </div>
  )
}

export default LawCard
