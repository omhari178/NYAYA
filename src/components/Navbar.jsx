import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20 px-6">
          <Link to="/" className="flex items-center gap-3 group">
            <span className="text-4xl group-hover:scale-110 transition-transform duration-300">⚖️</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              NyayaAI
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className={`font-semibold transition-colors ${isActive('/') ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>
              Home
            </Link>
            <Link to="/features" className={`font-semibold transition-colors ${isActive('/features') ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>
              Features
            </Link>
            <Link to="/pricing" className={`font-semibold transition-colors ${isActive('/pricing') ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>
              Pricing
            </Link>
            <Link to="/about" className={`font-semibold transition-colors ${isActive('/about') ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>
              About
            </Link>
            <Link to="/contact" className={`font-semibold transition-colors ${isActive('/contact') ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link to="/chatbot" className="hidden md:block btn-primary text-sm px-6 py-2">
                  AI Chatbot
                </Link>
                <div className="flex items-center gap-3">
                  <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-white font-bold">
                      {user?.name?.[0]?.toUpperCase()}
                    </div>
                    <span className="font-semibold text-gray-700">{user?.name}</span>
                  </div>
                  <button onClick={handleLogout} className="text-gray-600 hover:text-red-600 font-semibold transition-colors">
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="hidden md:block font-semibold text-gray-600 hover:text-primary transition-colors">
                  Login
                </Link>
                <Link to="/signup" className="btn-gold text-sm px-6 py-2">
                  Sign Up Free
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
