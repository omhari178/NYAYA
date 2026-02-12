import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container-custom section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
            <h1 className="text-4xl font-bold text-primary mb-2">Welcome, {user?.name}!</h1>
            <p className="text-gray-600">Your legal AI dashboard</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="card cursor-pointer" onClick={() => navigate('/chatbot')}>
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-2xl font-bold text-primary mb-2">AI Chatbot</h3>
              <p className="text-gray-600">Get instant legal guidance</p>
            </div>

            <div className="card">
              <div className="text-5xl mb-4">📄</div>
              <h3 className="text-2xl font-bold text-primary mb-2">Documents</h3>
              <p className="text-gray-600">Review legal documents</p>
            </div>

            <div className="card">
              <div className="text-5xl mb-4">⚖️</div>
              <h3 className="text-2xl font-bold text-primary mb-2">Cases</h3>
              <p className="text-gray-600">Track your cases</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
