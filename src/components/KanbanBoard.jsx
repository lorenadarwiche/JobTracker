import { useState, useEffect, useRef } from 'react'
import { Plus, MoreHorizontal, Pencil, Trash2, BarChart3, Search, SlidersHorizontal, ArrowUpDown, Filter, ChevronDown, Calendar as CalendarIcon, Map as MapIcon, FileText, X, Check } from 'lucide-react'
import DeleteConfirmation from './DeleteConfirmation'
import Analytics from './Analytics'
import ViewSettings from './ViewSettings'
import ChartView from './ChartView'
import MapView from './MapView'
import CalendarView from './CalendarView'
import TimelineView from './TimelineView'
import SortModal from './SortModal'
import { exportToCSV, exportToXLSX } from '../utils/exportData'
import { exportChartAsJPEG, exportChartAsPNG, exportChartAsPDF } from '../utils/exportChart'

const STATUSES = ['To apply', 'Applied', 'Offer']

const STATUS_COLORS = {
  'To apply': { bg: 'bg-emerald-900/40', border: 'border-emerald-700/50', tag: 'bg-emerald-700/60 text-emerald-100' },
  'Applied': { bg: 'bg-amber-900/40', border: 'border-amber-700/50', tag: 'bg-amber-700/60 text-amber-100' },
  'Offer': { bg: 'bg-cyan-900/40', border: 'border-cyan-700/50', tag: 'bg-cyan-700/60 text-cyan-100' }
}

export default function KanbanBoard({ jobs, onEdit, onDelete, onAdd }) {
  const [viewMode, setViewMode] = useState('grouped')
  const [jobToDelete, setJobToDelete] = useState(null)
  const [openMenuId, setOpenMenuId] = useState(null)
  const [isSortOpen, setIsSortOpen] = useState(false)
  const [sortField, setSortField] = useState('status')
  const [sortDirection, setSortDirection] = useState('desc')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [currentLayout, setCurrentLayout] = useState('board')
  const [chartType, setChartType] = useState('pie')
  const [chartColors, setChartColors] = useState('auto')
  const [showDataSource, setShowDataSource] = useState('status')
  const [chartSize, setChartSize] = useState('medium')
  const [stageFilter, setStageFilter] = useState('all')
  const [loadLimit, setLoadLimit] = useState(50)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (openMenuId !== null) {
        // Check if click is outside all menus
        const menus = document.querySelectorAll('[data-menu-id]')
        let clickedInsideMenu = false
        menus.forEach(menu => {
          if (menu.contains(event.target)) {
            clickedInsideMenu = true
          }
        })
        if (!clickedInsideMenu) {
          setOpenMenuId(null)
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [openMenuId])

  // Filter jobs by search query
  const searchFilteredJobs = searchQuery
    ? jobs.filter(job => {
        const query = searchQuery.toLowerCase()
        return (
          (job.company && job.company.toLowerCase().includes(query)) ||
          (job.position && job.position.toLowerCase().includes(query)) ||
          (job.status && job.status.toLowerCase().includes(query)) ||
          (job.location && job.location.toLowerCase().includes(query)) ||
          (job.link && job.link.toLowerCase().includes(query))
        )
      })
    : jobs

  // Filter jobs by status
  const statusFilteredJobs = statusFilter === 'all'
    ? searchFilteredJobs
    : searchFilteredJobs.filter(job => job.status === statusFilter)

  // Sort jobs based on selected field and direction
  const sortedJobs = [...statusFilteredJobs].sort((a, b) => {
    let aValue = a[sortField]
    let bValue = b[sortField]
    
    // Handle undefined or null values
    if (aValue === undefined || aValue === null) aValue = ''
    if (bValue === undefined || bValue === null) bValue = ''
    
    // Handle date fields specially
    if (sortField === 'appliedDate' || sortField === 'date') {
      aValue = aValue ? new Date(aValue).getTime() : 0
      bValue = bValue ? new Date(bValue).getTime() : 0
    }
    // Convert to string for comparison if needed
    else if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase()
      bValue = typeof bValue === 'string' ? bValue.toLowerCase() : bValue
    }
    
    // Compare values
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1
    return 0
  })

  // Apply load limit to sorted jobs
  const limitedJobs = sortedJobs.slice(0, loadLimit)
  
  const groupedJobs = STATUSES.reduce((acc, status) => {
    acc[status] = limitedJobs.filter(job => job.status === status)
    return acc
  }, {})

  // Export handlers for data
  const handleExportCSV = () => {
    const timestamp = new Date().toISOString().split('T')[0]
    exportToCSV(jobs, `job-tracker-${timestamp}.csv`)
  }

  const handleExportXLSX = () => {
    const timestamp = new Date().toISOString().split('T')[0]
    exportToXLSX(jobs, `job-tracker-${timestamp}.xlsx`)
  }

  // Export handlers for charts
  const handleExportChartJPEG = () => {
    exportChartAsJPEG()
  }

  const handleExportChartPNG = () => {
    exportChartAsPNG()
  }

  const handleExportChartPDF = () => {
    exportChartAsPDF()
  }

  const JobCard = ({ job }) => {
    const colors = STATUS_COLORS[job.status] || STATUS_COLORS['Applied']
    const isMenuOpen = openMenuId === job.id

    return (
      <div className={`${colors.bg} border ${colors.border} rounded-lg p-4 hover:bg-opacity-70 transition-all relative group`}>
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gray-700 rounded flex items-center justify-center">
              <span className="text-xs">{job.company?.[0] || '?'}</span>
            </div>
            <span className="font-semibold text-white">{job.company}</span>
          </div>
          <div className="relative" data-menu-id={job.id}>
            <button
              onClick={() => setOpenMenuId(isMenuOpen ? null : job.id)}
              className="p-1 hover:bg-gray-700/50 rounded opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreHorizontal size={16} className="text-gray-400" />
            </button>
            {isMenuOpen && (
              <div className="absolute right-0 mt-1 w-40 bg-[#2a2a2a] border border-gray-700 rounded-lg shadow-xl z-10">
                <button
                  onClick={() => {
                    onEdit(job)
                    setOpenMenuId(null)
                  }}
                  className="w-full flex items-center space-x-2 px-4 py-2.5 hover:bg-gray-700/50 text-left text-sm"
                >
                  <Pencil size={14} />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => {
                    setJobToDelete(job)
                    setOpenMenuId(null)
                  }}
                  className="w-full flex items-center space-x-2 px-4 py-2.5 hover:bg-gray-700/50 text-left text-sm text-red-400"
                >
                  <Trash2 size={14} />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="text-sm text-gray-300 mb-2">{job.position}</div>
        <div className="text-xs text-gray-500">{job.location || 'Remote'}</div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-200">Positions to apply to</h2>
      </div>

      <p className="text-sm text-gray-400 mb-4">
        ↓ Move your applications along the status pipeline
      </p>

      {/* Toolbar with View Toggle and Actions */}
      <div className="flex items-center justify-between mb-6">
        {/* View Toggle - Left Side */}
        <div className="flex items-center space-x-2 text-sm">
          <button
            onClick={() => {
              setViewMode('grouped')
              setCurrentLayout('board')
            }}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
              currentLayout === 'board'
                ? 'bg-[#252525] text-white'
                : 'text-gray-400 hover:text-gray-300 hover:bg-[#252525]'
            }`}
          >
            <div className="w-3 h-3 border border-current rounded"></div>
            <span>Grouped by stage</span>
          </button>
          <button
            onClick={() => {
              setViewMode('all')
              setCurrentLayout('list')
            }}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
              currentLayout === 'list'
                ? 'bg-[#252525] text-white'
                : 'text-gray-400 hover:text-gray-300 hover:bg-[#252525]'
            }`}
          >
            <div className="flex space-x-0.5">
              <div className="w-1 h-3 bg-current rounded-sm"></div>
              <div className="w-1 h-3 bg-current rounded-sm"></div>
              <div className="w-1 h-3 bg-current rounded-sm"></div>
            </div>
            <span>{statusFilter === 'all' ? 'All applications' : statusFilter}</span>
          </button>
        </div>

        {/* Toolbar Actions - Right Side */}
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`p-2 rounded-lg transition-colors ${
              isFilterOpen || statusFilter !== 'all' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-[#252525]'
            }`}
            title="Filter"
          >
            <Filter size={18} />
          </button>
          <button
            onClick={() => setIsSortOpen(!isSortOpen)}
            className={`p-2 rounded-lg transition-colors ${
              isSortOpen ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-[#252525]'
            }`}
            title="Sort"
          >
            <ArrowUpDown size={18} />
          </button>
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className={`p-2 rounded-lg transition-colors ${
              isSearchOpen ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-[#252525]'
            }`}
            title="Search"
          >
            <Search size={18} />
          </button>
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 text-gray-400 hover:text-white hover:bg-[#252525] rounded-lg transition-colors"
            title="Settings"
          >
            <SlidersHorizontal size={18} />
          </button>
          <button
            onClick={() => onAdd(null)}
            className="flex items-center space-x-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors ml-2"
          >
            <span className="text-sm font-medium">New</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {isSearchOpen && (
        <div className="px-6 py-3 bg-[#1a1a1a] border-b border-gray-700">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by company, position, status, location..."
              className="w-full pl-10 pr-10 py-2 bg-[#2a2a2a] border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Filter Dropdown */}
      {isFilterOpen && (
        <div className="px-6 py-3 bg-[#1a1a1a] border-b border-gray-700">
          <div className="space-y-2">
            <button
              onClick={() => {
                setStatusFilter('all')
                setIsFilterOpen(false)
              }}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                statusFilter === 'all'
                  ? 'bg-blue-900/20 border border-blue-500'
                  : 'hover:bg-gray-700/50'
              }`}
            >
              <span className="text-sm text-white">All applications</span>
              {statusFilter === 'all' && <Check size={16} className="text-blue-400" />}
            </button>
            <button
              onClick={() => {
                setStatusFilter('To apply')
                setIsFilterOpen(false)
              }}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                statusFilter === 'To apply'
                  ? 'bg-blue-900/20 border border-blue-500'
                  : 'hover:bg-gray-700/50'
              }`}
            >
              <span className="text-sm text-white">To apply</span>
              {statusFilter === 'To apply' && <Check size={16} className="text-blue-400" />}
            </button>
            <button
              onClick={() => {
                setStatusFilter('Applied')
                setIsFilterOpen(false)
              }}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                statusFilter === 'Applied'
                  ? 'bg-blue-900/20 border border-blue-500'
                  : 'hover:bg-gray-700/50'
              }`}
            >
              <span className="text-sm text-white">Applied</span>
              {statusFilter === 'Applied' && <Check size={16} className="text-blue-400" />}
            </button>
            <button
              onClick={() => {
                setStatusFilter('Offer')
                setIsFilterOpen(false)
              }}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                statusFilter === 'Offer'
                  ? 'bg-blue-900/20 border border-blue-500'
                  : 'hover:bg-gray-700/50'
              }`}
            >
              <span className="text-sm text-white">Offer</span>
              {statusFilter === 'Offer' && <Check size={16} className="text-blue-400" />}
            </button>
          </div>
        </div>
      )}

      {/* Sort Controls Row */}

      {/* Content Views */}
      {currentLayout === 'chart' ? (
        <ChartView 
          jobs={limitedJobs} 
          chartType={chartType}
          chartColors={chartColors}
          showDataSource={showDataSource}
          chartSize={chartSize}
          stageFilter={stageFilter}
        />
      ) : currentLayout === 'board' ? (
        <div className={`grid grid-cols-1 ${statusFilter === 'all' ? 'md:grid-cols-3' : 'md:grid-cols-1 max-w-md'} gap-6`}>
          {STATUSES
            .filter(status => statusFilter === 'all' || status === statusFilter)
            .map(status => {
              const colors = STATUS_COLORS[status]
              const statusJobs = groupedJobs[status] || []

              return (
                <div key={status} className="space-y-4">
                <div className="flex items-center space-x-2 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${colors.tag}`}>
                    {status}
                  </span>
                </div>
                <div className="space-y-3">
                  {statusJobs.map(job => (
                    <JobCard key={job.id} job={job} />
                  ))}
                  <button
                    onClick={() => onAdd(status)}
                    className="w-full px-4 py-3 border border-dashed border-gray-700 rounded-lg hover:border-gray-600 hover:bg-[#252525] transition-all text-sm text-gray-400 flex items-center justify-center space-x-2"
                  >
                    <Plus size={16} />
                    <span>New page</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      ) : currentLayout === 'table' ? (
        <div className="bg-[#2a2a2a] rounded-lg border border-gray-700 overflow-hidden">
          <div className="grid grid-cols-4 gap-4 p-4 border-b border-gray-700 font-semibold text-sm text-gray-300">
            <div>Company</div>
            <div>Position</div>
            <div>Status</div>
            <div>Date</div>
          </div>
          {limitedJobs.map(job => (
            <div key={job.id} className="grid grid-cols-4 gap-4 p-4 border-b border-gray-700 hover:bg-gray-700/30 text-sm">
              <div className="text-white">{job.company}</div>
              <div className="text-gray-300">{job.position}</div>
              <div className="text-gray-300">{job.status}</div>
              <div className="text-gray-400">{job.appliedDate || 'N/A'}</div>
            </div>
          ))}
        </div>
      ) : currentLayout === 'list' ? (
        <div className="space-y-3">
          {limitedJobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : currentLayout === 'calendar' ? (
        <CalendarView jobs={limitedJobs} />
      ) : currentLayout === 'timeline' ? (
        <TimelineView jobs={limitedJobs} onAdd={onAdd} />
      ) : currentLayout === 'map' ? (
        <MapView jobs={limitedJobs} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {limitedJobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}

      {/* Delete Confirmation */}
      {jobToDelete && (
        <DeleteConfirmation
          job={jobToDelete}
          onConfirm={() => {
            onDelete(jobToDelete.id)
            setJobToDelete(null)
          }}
          onCancel={() => setJobToDelete(null)}
        />
      )}

      {/* View Settings Panel */}
      <ViewSettings
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        currentLayout={currentLayout}
        onLayoutChange={setCurrentLayout}
        chartType={chartType}
        setChartType={setChartType}
        chartColors={chartColors}
        setChartColors={setChartColors}
        showDataSource={showDataSource}
        setShowDataSource={setShowDataSource}
        chartSize={chartSize}
        setChartSize={setChartSize}
        stageFilter={stageFilter}
        setStageFilter={setStageFilter}
        loadLimit={loadLimit}
        setLoadLimit={setLoadLimit}
        onExportCSV={handleExportCSV}
        onExportXLSX={handleExportXLSX}
        onExportChartJPEG={handleExportChartJPEG}
        onExportChartPNG={handleExportChartPNG}
        onExportChartPDF={handleExportChartPDF}
      />

      {/* Sort Modal */}
      <SortModal
        isOpen={isSortOpen}
        onClose={() => setIsSortOpen(false)}
        sortField={sortField}
        setSortField={setSortField}
        sortDirection={sortDirection}
        setSortDirection={setSortDirection}
      />
    </div>
  )
}
