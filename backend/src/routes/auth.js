import express from 'express'
import { signup, verifySignupOTP, login, verifyLoginOTP, getUser, resendOTP } from '../controllers/authController.js'
import { authMiddleware } from '../middleware/auth.js'

const router = express.Router()

router.post('/signup', signup)
router.post('/verify-signup-otp', verifySignupOTP)
router.post('/login', login)
router.post('/verify-login-otp', verifyLoginOTP)
router.post('/resend-otp', resendOTP)
router.get('/user', authMiddleware, getUser)

export default router
