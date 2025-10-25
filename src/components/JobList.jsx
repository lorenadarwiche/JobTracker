import { useState } from 'react'
import { MapPin, DollarSign, Calendar, Edit2, Trash2, FileText, ExternalLink } from 'lucide-react'
import { format } from 'date-fns'
import DeleteConfirmation from './DeleteConfirmation'

const STATUS_COLORS = {
  'Applied': 'bg-blue-100 text-blue-800 border-blue-200',
  'Phone Screen': 'bg-purple-100 text-purple-800 border-purple-200',
  'Technical Interview': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Onsite Interview': 'bg-orange-100 text-orange-800 border-orange-200',
  'Offer': 'bg-green-100 text-green-800 border-green-200',
  'Rejected': 'bg-red-100 text-red-800 border-red-200',
  'Withdrawn': 'bg-gray-100 text-gray-800 border-gray-200'
}

export default function JobList({ jobs, onEdit, onDelete }) {
  const [jobToDelete, setJobToDelete] = useState(null)

  if (jobs.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-12 text-center">
        <div className="max-w-md mx-auto">
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText size={48} className="text-blue-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No applications yet</h3>
          <p className="text-gray-600 mb-6">
            Start tracking your job applications by clicking the "Add Application" button above.
          </p>
        </div>
      </div>
    )
  }

  const handleDeleteClick = (job) => {
    setJobToDelete(job)
  }

  const confirmDelete = () => {
    if (jobToDelete) {
      onDelete(jobToDelete.id)
      setJobToDelete(null)
    }
  }

  const cancelDelete = () => {
    setJobToDelete(null)
  }

  return (
    <div className="space-y-4">
      {jobs.map(job => (
    <div
      key={job.id}
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                {job.position}
              </h3>
              <p className="text-lg text-gray-700 font-medium">
                {job.company}
              </p>
            </div>
            <span
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border ${
                STATUS_COLORS[job.status] || STATUS_COLORS['Applied']
              }`}
            >
              {job.status}
            </span>
          </div>

          <div className="flex flex-wrap gap-4 mb-3 text-sm text-gray-600">
            {job.location && (
              <div className="flex items-center space-x-1.5">
                <MapPin size={16} className="text-gray-400" />
                <span>{job.location}</span>
              </div>
            )}
            {job.salary && (
              <div className="flex items-center space-x-1.5">
                <DollarSign size={16} className="text-gray-400" />
                <span>{job.salary}</span>
              </div>
            )}
            {job.appliedDate && (
              <div className="flex items-center space-x-1.5">
                <Calendar size={16} className="text-gray-400" />
                <span>Applied: {format(new Date(job.appliedDate), 'MMM d, yyyy')}</span>
              </div>
            )}
            {job.url && (
              <a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-blue-600 hover:text-blue-800 hover:underline transition-colors"
              >
                <ExternalLink size={16} />
                <span>View Job Posting</span>
              </a>
            )}
          </div>

          {job.notes && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-sm text-gray-600 whitespace-pre-wrap">
                {job.notes}
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2 ml-4">
          <button
            onClick={() => onEdit(job)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={() => handleDeleteClick(job)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
      ))}
      
      {/* Delete Confirmation Modal */}
      {jobToDelete && (
        <DeleteConfirmation
          job={jobToDelete}
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
  )
}
