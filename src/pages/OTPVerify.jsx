import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './Login.css'

function OTPVerify() {
  const location = useLocation()
  const navigate = useNavigate()
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [timer, setTimer] = useState(60)
  const [canResend, setCanResend] = useState(false)

  const { type, contact, email, phone } = location.state || {}

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(interval)
    } else {
      setCanResend(true)
    }
  }, [timer])

  const handleOtpChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp]
      newOtp[index] = value
      setOtp(newOtp)

      // Auto-focus next input
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`).focus()
      }
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const otpValue = otp.join('')
    if (otpValue.length === 6) {
      // Simulate OTP verification
      alert(`${type === 'signup' ? 'Registration' : 'Login'} Successful!`)
      navigate('/chat')
    }
  }

  const handleResend = () => {
    setTimer(60)
    setCanResend(false)
    alert('OTP Resent!')
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo">📱</div>
            <h2>Verify OTP</h2>
            <p>Enter the 6-digit code sent to</p>
            <p className="contact-info">{contact || email || phone}</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="otp-container">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength="1"
                  className="otp-input"
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !digit && index > 0) {
                      document.getElementById(`otp-${index - 1}`).focus()
                    }
                  }}
                />
              ))}
            </div>

            <button type="submit" className="auth-btn">
              Verify & Continue
            </button>
          </form>

          <div className="auth-footer">
            {canResend ? (
              <p>Didn't receive code? <span onClick={handleResend}>Resend OTP</span></p>
            ) : (
              <p>Resend OTP in {timer}s</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OTPVerify
