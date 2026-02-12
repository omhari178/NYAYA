import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
})

export const sendOTPEmail = async (email, otp) => {
  const mailOptions = {
    from: `"NyayaAI" <${process.env.SMTP_USER}>`,
    to: email,
    subject: 'Your NyayaAI OTP Verification Code',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f4f4f4;">
        <div style="background: linear-gradient(135deg, #1e3a8a, #3b82f6); padding: 30px; border-radius: 10px; text-align: center;">
          <h1 style="color: #fff; margin: 0;">⚖️ NyayaAI</h1>
        </div>
        <div style="background: #fff; padding: 30px; border-radius: 10px; margin-top: 20px;">
          <h2 style="color: #1e3a8a;">Your OTP Verification Code</h2>
          <p style="font-size: 16px; color: #333;">Use the following OTP to complete your verification:</p>
          <div style="background: #f59e0b; color: #fff; font-size: 32px; font-weight: bold; padding: 20px; text-align: center; border-radius: 10px; margin: 20px 0; letter-spacing: 8px;">
            ${otp}
          </div>
          <p style="color: #666; font-size: 14px;">This OTP is valid for 5 minutes.</p>
          <p style="color: #666; font-size: 14px;">If you didn't request this, please ignore this email.</p>
        </div>
        <div style="text-align: center; margin-top: 20px; color: #999; font-size: 12px;">
          <p>© 2026 NyayaAI. All rights reserved.</p>
        </div>
      </div>
    `
  }

  await transporter.sendMail(mailOptions)
}
