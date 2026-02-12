import User from '../models/User.js'
import OTP from '../models/OTP.js'
import jwt from 'jsonwebtoken'
import { sendOTPEmail } from '../config/email.js'

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export const signup = async (req, res) => {
  try {
    const { name, email, mobile } = req.body

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { mobile }] })
    if (existingUser) {
      if (existingUser.email === email) {
        return res.status(400).json({ message: 'Email already registered' })
      }
      return res.status(400).json({ message: 'Mobile number already registered' })
    }

    // Generate OTP
    const otp = generateOTP()
    const expiry = new Date(Date.now() + 5 * 60 * 1000) // 5 minutes

    // Delete old OTPs for this email
    await OTP.deleteMany({ email })

    // Save new OTP
    await OTP.create({ email, otp, expiry })

    // Send OTP email
    await sendOTPEmail(email, otp)

    res.json({ 
      message: 'OTP sent to your email',
      tempData: { name, email, mobile }
    })
  } catch (error) {
    console.error('Signup error:', error)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}

export const verifySignupOTP = async (req, res) => {
  try {
    const { email, otp, name, mobile } = req.body

    // Find OTP
    const otpRecord = await OTP.findOne({ email, otp })
    
    if (!otpRecord) {
      return res.status(400).json({ message: 'Invalid OTP' })
    }

    if (new Date() > otpRecord.expiry) {
      await OTP.deleteOne({ _id: otpRecord._id })
      return res.status(400).json({ message: 'OTP expired' })
    }

    // Create user
    const user = await User.create({
      name,
      email,
      mobile,
      verified: true
    })

    // Delete OTP
    await OTP.deleteOne({ _id: otpRecord._id })

    // Generate JWT
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })

    res.json({
      message: 'Registration successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile
      }
    })
  } catch (error) {
    console.error('Verify OTP error:', error)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}

export const login = async (req, res) => {
  try {
    const { email } = req.body

    // Check if user exists
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({ message: 'Email not registered. Please sign up first.' })
    }

    // Generate OTP
    const otp = generateOTP()
    const expiry = new Date(Date.now() + 5 * 60 * 1000)

    // Delete old OTPs
    await OTP.deleteMany({ email })

    // Save new OTP
    await OTP.create({ email, otp, expiry })

    // Send OTP email
    await sendOTPEmail(email, otp)

    res.json({ message: 'OTP sent to your email' })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}

export const verifyLoginOTP = async (req, res) => {
  try {
    const { email, otp } = req.body

    // Find OTP
    const otpRecord = await OTP.findOne({ email, otp })
    
    if (!otpRecord) {
      return res.status(400).json({ message: 'Invalid OTP' })
    }

    if (new Date() > otpRecord.expiry) {
      await OTP.deleteOne({ _id: otpRecord._id })
      return res.status(400).json({ message: 'OTP expired' })
    }

    // Find user
    const user = await User.findOne({ email })

    // Delete OTP
    await OTP.deleteOne({ _id: otpRecord._id })

    // Generate JWT
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile
      }
    })
  } catch (error) {
    console.error('Verify login OTP error:', error)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}

export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-__v')
    res.json({ user })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

export const resendOTP = async (req, res) => {
  try {
    const { email } = req.body

    // Generate new OTP
    const otp = generateOTP()
    const expiry = new Date(Date.now() + 5 * 60 * 1000)

    // Delete old OTPs
    await OTP.deleteMany({ email })

    // Save new OTP
    await OTP.create({ email, otp, expiry })

    // Send OTP email
    await sendOTPEmail(email, otp)

    res.json({ message: 'New OTP sent to your email' })
  } catch (error) {
    console.error('Resend OTP error:', error)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}
