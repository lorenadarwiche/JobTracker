import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Calendar, Plus } from 'lucide-react'

export default function TimelineView({ jobs, onAdd }) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const timelineRef = useRef(null)
  const todayRef = useRef(null)
  
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const today = new Date()

  // Get month name
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December']

  // Generate dates for the current month
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const scrollToToday = () => {
    if (todayRef.current && timelineRef.current) {
      const todayElement = todayRef.current
      const container = timelineRef.current
      const elementLeft = todayElement.offsetLeft
      const containerWidth = container.clientWidth
      const elementWidth = todayElement.clientWidth
      
      // Scroll to center today's date
      container.scrollLeft = elementLeft - (containerWidth / 2) + (elementWidth / 2)
    }
  }

  const goToToday = () => {
    const now = new Date()
    setCurrentDate(now)
    // Wait for render then scroll
    setTimeout(scrollToToday, 100)
  }

  const isToday = (day) => {
    return day === today.getDate() && 
           month === today.getMonth() && 
           year === today.getFullYear()
  }

  // Auto-scroll to today on mount and when month changes
  useEffect(() => {
    if (month === today.getMonth() && year === today.getFullYear()) {
      setTimeout(scrollToToday, 100)
    }
  }, [month, year])

  // Group jobs by date for timeline
  const jobsByDate = jobs.reduce((acc, job) => {
    if (job.appliedDate) {
      const jobDate = new Date(job.appliedDate)
      if (jobDate.getMonth() === month && jobDate.getFullYear() === year) {
        const day = jobDate.getDate()
        if (!acc[day]) {
          acc[day] = []
        }
        acc[day].push(job)
      }
    }
    return acc
  }, {})

  return (
    <div className="h-screen flex flex-col bg-[#1a1a1a]">
      {/* Apple Timeline Style Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
        <div className="flex items-center space-x-4">
          <button
            onClick={goToToday}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-medium text-white transition-colors"
          >
            Today
          </button>
          <div className="flex items-center space-x-2">
            <button
              onClick={goToPreviousMonth}
              className="p-1 hover:bg-gray-800 rounded transition-colors"
            >
              <ChevronLeft size={18} className="text-gray-400" />
            </button>
            <button
              onClick={goToNextMonth}
              className="p-1 hover:bg-gray-800 rounded transition-colors"
            >
              <ChevronRight size={18} className="text-gray-400" />
            </button>
          </div>
          <h2 className="text-lg font-semibold text-white">
            {monthNames[month]} {year}
          </h2>
        </div>
      </div>

      {/* Timeline Content */}
      <div ref={timelineRef} className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="min-w-max">
          {/* Date Headers */}
          <div className="flex border-b border-gray-800 sticky top-0 bg-[#1a1a1a] z-10">
            {dates.map(day => {
              const todayDate = isToday(day)
              const dayDate = new Date(year, month, day)
              const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dayDate.getDay()]
              
              return (
                <div
                  key={day}
                  ref={todayDate ? todayRef : null}
                  className="flex-shrink-0 w-32 border-r border-gray-800 p-2 text-center"
                >
                  <div className="text-xs text-gray-500 mb-1">{dayName}</div>
                  <div className={`${
                    todayDate 
                      ? 'w-8 h-8 mx-auto rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold'
                      : 'text-gray-300'
                  }`}>
                    {day}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Timeline Grid */}
          <div className="flex relative h-[600px]">
            {dates.map(day => {
              const todayDate = isToday(day)
              const dayJobs = jobsByDate[day] || []
              const dayDate = new Date(year, month, day)
              const dayOfWeek = dayDate.getDay()
              const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
              
              return (
                <div
                  key={day}
                  className={`flex-shrink-0 w-32 border-r border-gray-800 p-2 relative ${
                    todayDate ? 'bg-blue-900/10' : ''
                  } ${isWeekend ? 'bg-gray-900/30' : ''}`}
                >
                  {dayJobs.map((job, idx) => (
                    <div
                      key={idx}
                      className="mb-2 bg-blue-600 rounded px-2 py-2 text-xs text-white cursor-pointer hover:bg-blue-700 transition-colors"
                      style={{ marginTop: `${idx * 4}px` }}
                    >
                      <div className="font-semibold">{job.company}</div>
                      <div className="text-blue-200 text-[10px] mt-1">{job.position}</div>
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Add New Button */}
      <div className="border-t border-gray-800 p-4">
        <button
          onClick={() => onAdd(null)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-medium text-white transition-colors"
        >
          <Plus size={16} />
          <span>New Application</span>
        </button>
      </div>
    </div>
  )
}
