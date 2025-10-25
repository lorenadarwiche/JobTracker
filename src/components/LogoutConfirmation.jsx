import { LogOut, X } from 'lucide-react'

const LogoutConfirmation = ({ userName, onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#252525] rounded-xl p-8 border border-gray-700 w-full max-w-md relative">
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 p-2 hover:bg-gray-700 rounded-lg transition-colors"
          title="Close"
        >
          <X size={20} className="text-gray-400" />
        </button>

        <div className="flex items-center justify-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
            <LogOut className="text-white" size={32} />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-center mb-2">Sign Out</h2>
        <p className="text-gray-400 text-center mb-6">
          Are you sure you want to sign out, <span className="text-white font-medium">{userName}</span>?
        </p>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 bg-[#1a1a1a] hover:bg-[#2a2a2a] text-gray-300 font-medium rounded-lg border border-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
          >
            Sign Out
          </button>
        </div>

        <p className="text-xs text-gray-500 text-center mt-4">
          Your data will be saved and available when you sign back in.
        </p>
      </div>
    </div>
  )
}

export default LogoutConfirmation
