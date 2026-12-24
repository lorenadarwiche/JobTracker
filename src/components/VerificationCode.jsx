import { useState, useEffect } from 'react'
import { Mail, ArrowLeft } from 'lucide-react'

const VerificationCode = ({ email, name, onVerify, onBack, onResend }) => {
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [timer, setTimer] = useState(60)
  const [canResend, setCanResend] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [successTimer, setSuccessTimer] = useState(5)

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1)
      }, 1000)
      return () => clearInterval(interval)
    } else {
      setCanResend(true)
    }
  }, [timer])

  useEffect(() => {
    if (isSuccess && successTimer > 0) {
      const interval = setInterval(() => {
        setSuccessTimer(prev => prev - 1)
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [isSuccess, successTimer])

  const handleChange = (index, value) => {
    if (value.length > 1) return // Prevent pasting multiple characters
    
    const newCode = [...code]
    newCode[index] = value
    setCode(newCode)
    setError('')

    // Auto-focus next input
    if (value && index < 5) {
      document.getElementById(`code-${index + 1}`)?.focus()
    }

    // Auto-submit when all fields are filled
    if (index === 5 && value) {
      const fullCode = newCode.join('')
      if (fullCode.length === 6) {
        handleVerify(fullCode)
      }
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      document.getElementById(`code-${index - 1}`)?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, 6)
    if (!/^\d+$/.test(pastedData)) return // Only allow numbers

    const newCode = pastedData.split('')
    while (newCode.length < 6) newCode.push('')
    setCode(newCode)

    if (pastedData.length === 6) {
      document.getElementById('code-5')?.focus()
      handleVerify(pastedData)
    }
  }

  const handleVerify = async (fullCode = code.join('')) => {
    if (fullCode.length !== 6) {
      setError('Please enter all 6 digits')
      return
    }

    setIsLoading(true)
    try {
      await onVerify(fullCode)
      // Show success message for 5 seconds
      setIsSuccess(true)
      setTimeout(() => {
        // onVerify already handles the login, this is just for the delay
      }, 5000)
    } catch (err) {
      setError(err.message)
      setIsLoading(false)
    }
  }

  const handleResend = async () => {
    setError('')
    setTimer(60)
    setCanResend(false)
    setCode(['', '', '', '', '', ''])
    document.getElementById('code-0')?.focus()
    await onResend()
  }

  if (isSuccess) {
    return (
      <div className="w-full max-w-md">
        <div className="bg-[#252525] rounded-xl p-8 border border-gray-700">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-center mb-2 text-green-400">Email Verified!</h2>
          <p className="text-gray-400 text-center mb-6">
            Your account has been successfully created.
          </p>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-900/30 border-4 border-green-500 mb-4">
              <span className="text-3xl font-bold text-green-400">{successTimer}</span>
            </div>
            <p className="text-sm text-gray-400">
              Redirecting to your dashboard in {successTimer} second{successTimer !== 1 ? 's' : ''}...
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-md">
      <div className="bg-[#252525] rounded-xl p-8 border border-gray-700">
        <div className="flex items-center justify-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Mail className="text-white" size={32} />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-center mb-2">Verify Your Email</h2>
        <p className="text-gray-400 text-center mb-6">
          We've sent a 6-digit code to<br />
          <span className="text-white font-medium">{email}</span>
        </p>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-3 text-center">
            Enter verification code
          </label>
          <div className="flex gap-2 justify-center" onPaste={handlePaste}>
            {code.map((digit, index) => (
              <input
                key={index}
                id={`code-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value.replace(/\D/g, ''))}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-14 text-center text-2xl font-bold bg-[#1a1a1a] border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                autoFocus={index === 0}
              />
            ))}
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-900/20 border border-red-800 rounded-lg">
            <p className="text-sm text-red-400">{error}</p>
          </div>
        )}

        <button
          onClick={() => handleVerify()}
          disabled={isLoading || code.join('').length !== 6}
          className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4"
        >
          {isLoading ? 'Verifying...' : 'Verify Email'}
        </button>

        <div className="text-center">
          <p className="text-sm text-gray-400 mb-2">
            Didn't receive the code?
          </p>
          {canResend ? (
            <button
              onClick={handleResend}
              className="text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              Resend code
            </button>
          ) : (
            <span className="text-sm text-gray-500">
              Resend in {timer}s
            </span>
          )}
          <p className="text-xs text-gray-500 mt-3">
            💡 Tip: Check your spam folder or hit F12 and select console for the code
          </p>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-700">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-sm text-gray-400 hover:text-gray-300 transition-colors mx-auto"
          >
            <ArrowLeft size={16} />
            <span>Back to registration</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default VerificationCode
