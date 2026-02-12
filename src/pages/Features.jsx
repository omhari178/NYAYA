function Features() {
  const features = [
    { icon: '🤖', title: 'AI Legal Analysis', desc: 'Advanced AI analyzes your legal situation and provides relevant guidance' },
    { icon: '⚖️', title: 'Case Prediction', desc: 'Predict outcomes based on historical data and similar cases' },
    { icon: '📄', title: 'Document Review', desc: 'Upload and analyze legal documents instantly' },
    { icon: '💬', title: 'Legal Chatbot', desc: '24/7 AI assistant for all your legal queries' },
    { icon: '📊', title: 'Real-time Insights', desc: 'Stay updated with latest legal developments' },
    { icon: '🔒', title: 'Secure & Private', desc: 'Bank-level encryption for your data' }
  ]

  return (
    <div className="min-h-screen">
      <section className="section-padding bg-gradient-to-br from-primary to-primary-light text-white">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-6">Powerful Features</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Everything you need for legal guidance
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="card">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-primary mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Features
