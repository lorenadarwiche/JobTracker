import { useState } from 'react'
import Login from './Login'
import Register from './Register'
import { FileText } from 'lucide-react'

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="min-h-screen bg-[#191919] text-white flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-br from-gray-600 to-gray-700 opacity-30"></div>
        <div className="absolute top-0 left-0 w-full h-64" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.15) 0%, transparent 50%)',
          backgroundSize: '100% 100%'
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md">
        {/* Logo and App Name */}
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl items-center justify-center mb-4 shadow-lg">
            <FileText className="text-gray-700" size={32} />
          </div>
          <h1 className="text-3xl font-bold">Job Application Tracker</h1>
          <p className="text-gray-400 mt-2">Organize and manage your job search</p>
        </div>

        {/* Auth Forms */}
        {isLogin ? (
          <Login onSwitchToRegister={() => setIsLogin(false)} />
        ) : (
          <Register onSwitchToLogin={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  )
}

export default AuthForm
