import { useState, useEffect, useMemo } from 'react'
import { Briefcase, BarChart3, Plus, Search, X, ArrowUpDown } from 'lucide-react'
import JobForm from './components/JobForm'
import JobList from './components/JobList'
import Analytics from './components/Analytics'
import { saveToLocalStorage, loadFromLocalStorage } from './utils/storage'

function App() {
  const [jobs, setJobs] = useState([])
  const [activeTab, setActiveTab] = useState('jobs')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingJob, setEditingJob] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest')

  // Load jobs from localStorage on mount
  useEffect(() => {
    const savedJobs = loadFromLocalStorage('jobs')
    if (savedJobs) {
      setJobs(savedJobs)
    }
    setIsLoaded(true)
  }, [])

  // Save jobs to localStorage whenever they change (after initial load)
  useEffect(() => {
    if (isLoaded) {
      saveToLocalStorage('jobs', jobs)
    }
  }, [jobs, isLoaded])

  const handleAddJob = (jobData) => {
    if (editingJob) {
      setJobs(jobs.map(job => job.id === editingJob.id ? { ...jobData, id: editingJob.id, createdAt: job.createdAt } : job))
      setEditingJob(null)
    } else {
      const newJob = {
        ...jobData,
        id: Date.now(),
        createdAt: new Date().toISOString()
      }
      setJobs([newJob, ...jobs])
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

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingJob(null)
  }

  // Filter and sort jobs based on search query and sort option
  const filteredAndSortedJobs = useMemo(() => {
    // Extract salary number for sorting
    const extractSalary = (salaryString) => {
      if (!salaryString) return 0
      const numbers = salaryString.match(/\d+/g)
      if (!numbers) return 0
      // Get average if range, or first number
      if (numbers.length >= 2) {
        return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2
      }
      return parseInt(numbers[0])
    }

    // First, filter by search query
    let result = jobs
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = jobs.filter(job => 
        job.company?.toLowerCase().includes(query) ||
        job.position?.toLowerCase().includes(query) ||
        job.location?.toLowerCase().includes(query)
      )
    }

    // Then, sort
    const sorted = [...result]
    switch (sortBy) {
      case 'company-asc':
        sorted.sort((a, b) => (a.company || '').localeCompare(b.company || ''))
        break
      case 'company-desc':
        sorted.sort((a, b) => (b.company || '').localeCompare(a.company || ''))
        break
      case 'location-asc':
        sorted.sort((a, b) => (a.location || '').localeCompare(b.location || ''))
        break
      case 'location-desc':
        sorted.sort((a, b) => (b.location || '').localeCompare(a.location || ''))
        break
      case 'salary-high':
        sorted.sort((a, b) => extractSalary(b.salary) - extractSalary(a.salary))
        break
      case 'salary-low':
        sorted.sort((a, b) => extractSalary(a.salary) - extractSalary(b.salary))
        break
      case 'oldest':
        sorted.sort((a, b) => {
          const dateA = a.appliedDate ? new Date(a.appliedDate).getTime() : 0
          const dateB = b.appliedDate ? new Date(b.appliedDate).getTime() : 0
          return dateA - dateB
        })
        break
      case 'newest':
      default:
        sorted.sort((a, b) => {
          const dateA = a.appliedDate ? new Date(a.appliedDate).getTime() : 0
          const dateB = b.appliedDate ? new Date(b.appliedDate).getTime() : 0
          return dateB - dateA
        })
    }

    return sorted
  }, [jobs, searchQuery, sortBy])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-lg">
                <Briefcase className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Job Application Tracker</h1>
                <p className="text-sm text-gray-600 mt-1">Manage your job search journey</p>
              </div>
            </div>
            {activeTab === 'jobs' && (
              <button
                onClick={() => setIsFormOpen(true)}
                className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Plus size={20} />
                <span className="font-semibold">Add Application</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="bg-white rounded-lg shadow-sm p-1 inline-flex space-x-1">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-md font-medium transition-all ${
              activeTab === 'jobs'
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Briefcase size={18} />
            <span>Applications</span>
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-md font-medium transition-all ${
              activeTab === 'analytics'
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <BarChart3 size={18} />
            <span>Analytics</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'jobs' && (
          <>
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="text-gray-400" size={20} />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by company, position, or location..."
                  className="w-full pl-12 pr-12 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white shadow-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>
              {searchQuery && (
                <p className="mt-2 text-sm text-gray-600">
                  Found {filteredAndSortedJobs.length} {filteredAndSortedJobs.length === 1 ? 'application' : 'applications'}
                </p>
              )}
            </div>
            
            {/* Sort Controls */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <ArrowUpDown size={16} className="inline mr-1" />
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full max-w-xs px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white shadow-sm"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="company-asc">Company (A-Z)</option>
                <option value="company-desc">Company (Z-A)</option>
                <option value="location-asc">Location (A-Z)</option>
                <option value="location-desc">Location (Z-A)</option>
                <option value="salary-high">Salary (High to Low)</option>
                <option value="salary-low">Salary (Low to High)</option>
              </select>
            </div>

            <JobList
              jobs={filteredAndSortedJobs}
              onEdit={handleEditJob}
              onDelete={handleDeleteJob}
            />
          </>
        )}
        {activeTab === 'analytics' && <Analytics jobs={jobs} />}
      </main>

      {/* Job Form Modal */}
      {isFormOpen && (
        <JobForm
          job={editingJob}
          onSubmit={handleAddJob}
          onClose={handleCloseForm}
        />
      )}
    </div>
  )
}

export default App
