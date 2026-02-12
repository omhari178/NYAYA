function About() {
  return (
    <div className="min-h-screen">
      <section className="section-padding bg-gradient-to-br from-primary to-primary-light text-white">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-6">About NyayaAI</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Empowering India with AI-powered legal intelligence
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-4">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                NyayaAI aims to democratize legal knowledge in India by providing accessible, 
                AI-powered legal guidance to every citizen. We believe that understanding your 
                legal rights should not be a privilege but a fundamental right.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-primary mb-4">Our Vision</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To become India's most trusted legal AI platform, bridging the gap between 
                citizens and the complex legal system through technology and innovation.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-primary mb-4">Our Technology</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Built on advanced AI and machine learning, NyayaAI uses Retrieval-Augmented 
                Generation (RAG) to provide accurate, verified legal information based on 
                Indian laws, regulations, and case precedents.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
