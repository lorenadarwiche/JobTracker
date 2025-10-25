import { useState, useEffect } from 'react'
import { FileText, Upload, Plus, Pencil, Trash2, Check, X, LogOut } from 'lucide-react'
import KanbanBoard from './components/KanbanBoard'
import JobFormModal from './components/JobFormModal'
import AuthForm from './components/AuthForm'
import LogoutConfirmation from './components/LogoutConfirmation'
import { useAuth } from './context/AuthContext'
import { saveToLocalStorage, loadFromLocalStorage } from './utils/storage'

function App() {
  const { currentUser, logout, isLoading: authLoading } = useAuth()
  const [jobs, setJobs] = useState([])
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingJob, setEditingJob] = useState(null)
  const [defaultStatus, setDefaultStatus] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [actionItems, setActionItems] = useState([
    { id: 1, text: 'Update LinkedIn profile', completed: false },
    { id: 2, text: 'Refine portfolio to be more UX oriented', completed: false },
    { id: 3, text: 'Send Emma a follow-up email to express gratitude', completed: false }
  ])
  const [editingActionId, setEditingActionId] = useState(null)
  const [editingActionText, setEditingActionText] = useState('')
  const [newActionText, setNewActionText] = useState('')
  const [resumeFile, setResumeFile] = useState(null)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [showNavbar, setShowNavbar] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  // Load data from localStorage on mount
  useEffect(() => {
    if (currentUser) {
      const savedJobs = loadFromLocalStorage('jobs', currentUser.id)
      const savedActions = loadFromLocalStorage('actionItems', currentUser.id)
      const savedResume = loadFromLocalStorage('resumeFile', currentUser.id)
      if (savedJobs) setJobs(savedJobs)
      if (savedActions) setActionItems(savedActions)
      if (savedResume) setResumeFile(savedResume)
      setIsLoaded(true)
    }
  }, [currentUser])

  // Save to localStorage
  useEffect(() => {
    if (isLoaded && currentUser) {
      saveToLocalStorage('jobs', jobs, currentUser.id)
      saveToLocalStorage('actionItems', actionItems, currentUser.id)
      if (resumeFile) {
        saveToLocalStorage('resumeFile', resumeFile, currentUser.id)
      }
    }
  }, [jobs, actionItems, resumeFile, isLoaded, currentUser])

  // Handle navbar show/hide on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      if (currentScrollY < 10) {
        // Always show at top
        setShowNavbar(true)
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down - hide navbar
        setShowNavbar(false)
      } else {
        // Scrolling up - show navbar
        setShowNavbar(true)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  // Show auth form if not authenticated
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#191919] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  if (!currentUser) {
    return <AuthForm />
  }

  const handleAddJob = (jobData) => {
    if (editingJob) {
      setJobs(jobs.map(job => 
        job.id === editingJob.id 
          ? { ...jobData, id: editingJob.id, createdAt: job.createdAt } 
          : job
      ))
      setEditingJob(null)
    } else {
      const newJob = {
        ...jobData,
        id: Date.now(),
        createdAt: new Date().toISOString()
      }
      setJobs([...jobs, newJob])
    }
    setIsFormOpen(false)
  }

  const handleEditJob = (job) => {
    setEditingJob(job)
    setIsFormOpen(true)
  }

  const handleDeleteJob = (id) => {
    setJobs(jobs.filter(job => job.id !== id))
  }

  const toggleActionItem = (id) => {
    setActionItems(actionItems.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ))
  }

  const addActionItem = () => {
    if (!newActionText.trim()) return
    const newItem = {
      id: Date.now(),
      text: newActionText,
      completed: false
    }
    setActionItems([...actionItems, newItem])
    setNewActionText('')
  }

  const startEditingAction = (item) => {
    setEditingActionId(item.id)
    setEditingActionText(item.text)
  }

  const saveActionEdit = () => {
    if (!editingActionText.trim()) return
    setActionItems(actionItems.map(item =>
      item.id === editingActionId ? { ...item, text: editingActionText } : item
    ))
    setEditingActionId(null)
    setEditingActionText('')
  }

  const cancelActionEdit = () => {
    setEditingActionId(null)
    setEditingActionText('')
  }

  const deleteActionItem = (id) => {
    setActionItems(actionItems.filter(item => item.id !== id))
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      // Store file info (not the actual file content to avoid localStorage size limits)
      setResumeFile({
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified
      })
    }
  }

  const handleRemoveResume = () => {
    setResumeFile(null)
    if (currentUser) {
      localStorage.removeItem(`${currentUser.id}_resumeFile`)
    }
  }

  const handleLogout = () => {
    setShowLogoutConfirm(true)
  }

  const confirmLogout = () => {
    logout()
    setJobs([])
    setActionItems([
      { id: 1, text: 'Update LinkedIn profile', completed: false },
      { id: 2, text: 'Refine portfolio to be more UX oriented', completed: false },
      { id: 3, text: 'Send Emma a follow-up email to express gratitude', completed: false }
    ])
    setResumeFile(null)
    setIsLoaded(false)
    setShowLogoutConfirm(false)
  }

  return (
    <div className="min-h-screen bg-[#191919] text-white">
      {/* Top Navigation Bar with Scroll Animation */}
      <div 
        className={`fixed top-0 left-0 right-0 bg-[#252525]/95 backdrop-blur-sm border-b border-gray-700 px-8 py-4 z-50 transition-transform duration-300 ease-in-out ${
          showNavbar ? 'translate-y-0' : '-translate-y-full'
        }`}
        style={{ boxShadow: showNavbar && lastScrollY > 10 ? '0 4px 6px -1px rgba(0, 0, 0, 0.3)' : 'none' }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <FileText className="text-gray-400" size={24} />
            <span className="text-lg font-semibold">Job Application Tracker</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>
      
      {/* Spacer for fixed navbar */}
      <div className="h-[72px]"></div>

      {/* Decorative Header */}
      <div className="relative h-40 bg-gradient-to-br from-gray-600 to-gray-700 overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)',
          backgroundSize: '100% 100%'
        }}></div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 -mt-20 pb-12">
        {/* Icon and Title */}
        <div className="mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <FileText className="text-gray-700" size={40} />
          </div>
          <h1 className="text-4xl font-bold mb-2">Job Application Tracker</h1>
          <p className="text-gray-400">Welcome back, {currentUser.name}!</p>
        </div>

        {/* Resume Section */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold mb-3 text-gray-200">Resume</h2>
          <p className="text-sm text-gray-400 mb-3">
            ↓ Upload your resume by clicking the block below and choosing a file from your computer
          </p>
          
          {resumeFile ? (
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#252525] rounded-lg border border-gray-700">
              <div className="flex items-center space-x-2">
                <FileText size={16} className="text-blue-400" />
                <span className="text-sm text-gray-300">{resumeFile.name}</span>
                <span className="text-xs text-gray-500">({(resumeFile.size / 1024).toFixed(1)} KB)</span>
              </div>
              <button
                onClick={handleRemoveResume}
                className="p-1 hover:bg-gray-700 rounded transition-colors"
                title="Remove file"
              >
                <X size={16} className="text-gray-400" />
              </button>
            </div>
          ) : (
            <label className="flex items-center space-x-2 px-4 py-2.5 bg-[#252525] hover:bg-[#2a2a2a] rounded-lg border border-gray-700 transition-colors cursor-pointer">
              <Upload size={16} className="text-gray-400" />
              <span className="text-sm text-gray-300">Upload or embed a file</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          )}
        </div>

        {/* Kanban Board */}
        <KanbanBoard
          jobs={jobs}
          onEdit={handleEditJob}
          onDelete={handleDeleteJob}
          onAdd={(status) => {
            setDefaultStatus(status)
            setIsFormOpen(true)
          }}
        />

        {/* Action Items */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-3 text-gray-200">Action items</h2>
          <p className="text-sm text-gray-400 mb-4">
            Outline and prioritize tasks for your job search journey.
          </p>
          <div className="space-y-2">
            {actionItems.map(item => (
              <div
                key={item.id}
                className="flex items-center space-x-3 p-3 hover:bg-[#252525] rounded-lg group transition-colors"
              >
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleActionItem(item.id)}
                  className="w-4 h-4 rounded border-gray-600 bg-[#252525] text-blue-500 focus:ring-blue-500 focus:ring-offset-0 flex-shrink-0"
                />
                {editingActionId === item.id ? (
                  <>
                    <input
                      type="text"
                      value={editingActionText}
                      onChange={(e) => setEditingActionText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') saveActionEdit()
                        if (e.key === 'Escape') cancelActionEdit()
                      }}
                      className="flex-1 px-3 py-1.5 bg-[#1a1a1a] border border-gray-700 rounded text-sm text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      autoFocus
                    />
                    <button
                      onClick={saveActionEdit}
                      className="p-1.5 hover:bg-green-900/40 rounded transition-colors"
                      title="Save"
                    >
                      <Check size={16} className="text-green-400" />
                    </button>
                    <button
                      onClick={cancelActionEdit}
                      className="p-1.5 hover:bg-gray-700 rounded transition-colors"
                      title="Cancel"
                    >
                      <X size={16} className="text-gray-400" />
                    </button>
                  </>
                ) : (
                  <>
                    <span className={`flex-1 text-sm ${item.completed ? 'text-gray-500 line-through' : 'text-gray-300'}`}>
                      {item.text}
                    </span>
                    <div className="opacity-0 group-hover:opacity-100 flex items-center space-x-1 transition-opacity">
                      <button
                        onClick={() => startEditingAction(item)}
                        className="p-1.5 hover:bg-gray-700 rounded transition-colors"
                        title="Edit"
                      >
                        <Pencil size={14} className="text-gray-400" />
                      </button>
                      <button
                        onClick={() => deleteActionItem(item.id)}
                        className="p-1.5 hover:bg-red-900/40 rounded transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={14} className="text-red-400" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
            
            {/* Add New Action Item */}
            <div className="flex items-center space-x-3 p-3">
              <div className="w-4 h-4 flex-shrink-0"></div>
              <input
                type="text"
                value={newActionText}
                onChange={(e) => setNewActionText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addActionItem()}
                placeholder="Add a new action item..."
                className="flex-1 px-3 py-1.5 bg-[#1a1a1a] border border-gray-700 rounded text-sm text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <button
                onClick={addActionItem}
                disabled={!newActionText.trim()}
                className="p-1.5 hover:bg-blue-900/40 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Add"
              >
                <Plus size={16} className="text-blue-400" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Job Form Modal */}
      {isFormOpen && (
        <JobFormModal
          job={editingJob}
          defaultStatus={defaultStatus}
          onSubmit={handleAddJob}
          onClose={() => {
            setIsFormOpen(false)
            setEditingJob(null)
            setDefaultStatus(null)
          }}
        />
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <LogoutConfirmation
          userName={currentUser.name}
          onConfirm={confirmLogout}
          onCancel={() => setShowLogoutConfirm(false)}
        />
      )}
    </div>
  )
}

export default App
