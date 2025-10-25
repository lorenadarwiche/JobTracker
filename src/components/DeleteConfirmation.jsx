import { AlertTriangle, X } from 'lucide-react'

export default function DeleteConfirmation({ job, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
      <div className="bg-[#2a2a2a] rounded-xl shadow-2xl max-w-md w-full border border-gray-700">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-red-900/40 p-3 rounded-full">
                <AlertTriangle className="text-red-400" size={24} />
              </div>
              <h2 className="text-xl font-bold text-white">Delete Application</h2>
            </div>
            <button
              onClick={onCancel}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X size={20} className="text-gray-400" />
            </button>
          </div>

          <div className="mb-6">
            <p className="text-gray-300 mb-3">
              Are you sure you want to delete this application?
            </p>
            <div className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-700">
              <p className="font-semibold text-white">{job.position}</p>
              <p className="text-sm text-gray-400">{job.company}</p>
            </div>
            <p className="text-sm text-red-400 mt-3 font-medium">
              This action cannot be undone.
            </p>
          </div>

          <div className="flex items-center justify-end space-x-3">
            <button
              onClick={onCancel}
              className="px-6 py-2.5 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="px-6 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium shadow-lg hover:shadow-xl"
            >
              Delete Application
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
