import './ConfidenceBadge.css'

function ConfidenceBadge({ score }) {
  const getColor = () => {
    if (score >= 80) return 'high'
    if (score >= 60) return 'medium'
    return 'low'
  }

  return (
    <div className={`confidence-badge ${getColor()}`}>
      <span className="badge-label">Confidence</span>
      <span className="badge-score">{score}%</span>
    </div>
  )
}

export default ConfidenceBadge
