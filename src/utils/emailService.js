import emailjs from '@emailjs/browser'

// EmailJS Configuration
// You'll need to set up a free account at https://www.emailjs.com/
// and replace these with your actual credentials
const EMAILJS_SERVICE_ID = 'service_96il7tk' // Replace with your EmailJS service ID
const EMAILJS_TEMPLATE_ID = 'template_qrmbu3l' // Replace with your EmailJS template ID
const EMAILJS_PUBLIC_KEY = 't_T36KgXLtYJjpxWh' // Replace with your EmailJS public key

// Initialize EmailJS on module load
emailjs.init(EMAILJS_PUBLIC_KEY)

// Generate a 6-digit verification code
export const generateVerificationCode = () => {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

// Send verification email
export const sendVerificationEmail = async (email, name, code) => {
  try {
    console.log('📧 Attempting to send email...')
    console.log('Service ID:', EMAILJS_SERVICE_ID)
    console.log('Template ID:', EMAILJS_TEMPLATE_ID)
    console.log('To:', email)
    
    const templateParams = {
      email: email,  // Matches {{email}} in EmailJS template
      to_name: name,
      verification_code: code,
      from_name: 'Job Application Tracker'
    }

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    )
    
    console.log('✅ Verification email sent successfully!')
    console.log('Response:', response)
    return { success: true }
  } catch (error) {
    console.error('❌ EmailJS Error Details:')
    console.error('Error:', error)
    console.error('Error text:', error.text)
    console.error('Error status:', error.status)
    
    // Fallback to console logging for debugging
    console.log('═══════════════════════════════════════')
    console.log('📧 VERIFICATION CODE (Fallback)')
    console.log('═══════════════════════════════════════')
    console.log(`Email: ${email}`)
    console.log(`Name: ${name}`)
    console.log(`Code: ${code}`)
    console.log('═══════════════════════════════════════')
    
    return { success: false, error: error.text || error.message }
  }
}

// Store verification code temporarily (in production, use backend)
export const storeVerificationCode = (email, code) => {
  const verificationData = {
    code,
    timestamp: Date.now(),
    expiresIn: 10 * 60 * 1000 // 10 minutes
  }
  sessionStorage.setItem(`verification_${email}`, JSON.stringify(verificationData))
}

// Verify code
export const verifyCode = (email, inputCode) => {
  const stored = sessionStorage.getItem(`verification_${email}`)
  
  if (!stored) {
    return { valid: false, message: 'No verification code found. Please request a new one.' }
  }

  const { code, timestamp, expiresIn } = JSON.parse(stored)
  
  // Check if expired
  if (Date.now() - timestamp > expiresIn) {
    sessionStorage.removeItem(`verification_${email}`)
    return { valid: false, message: 'Verification code has expired. Please request a new one.' }
  }

  // Check if code matches
  if (code !== inputCode) {
    return { valid: false, message: 'Invalid verification code. Please try again.' }
  }

  // Valid code - remove from storage
  sessionStorage.removeItem(`verification_${email}`)
  return { valid: true, message: 'Email verified successfully!' }
}
