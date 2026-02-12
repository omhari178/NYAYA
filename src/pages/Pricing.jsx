function Pricing() {
  const plans = [
    { name: 'Free', price: '₹0', features: ['5 AI queries/month', 'Basic legal guidance', 'Email support'] },
    { name: 'Pro', price: '₹499', features: ['Unlimited AI queries', 'Document review', 'Priority support', 'Case tracking'] },
    { name: 'Enterprise', price: 'Custom', features: ['Everything in Pro', 'Dedicated support', 'Custom integrations', 'Team access'] }
  ]

  return (
    <div className="min-h-screen">
      <section className="section-padding bg-gradient-to-br from-primary to-primary-light text-white">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-6">Simple Pricing</h1>
          <p className="text-xl text-blue-100">Choose the plan that fits your needs</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, idx) => (
              <div key={idx} className={`card ${idx === 1 ? 'border-4 border-gold scale-105' : ''}`}>
                <h3 className="text-2xl font-bold text-primary mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-gray-900 mb-6">{plan.price}<span className="text-lg text-gray-500">/month</span></div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={idx === 1 ? 'btn-gold w-full' : 'btn-primary w-full'}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Pricing
