import { useState } from 'react'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Search } from 'lucide-react'

export default function CalendarView({ jobs }) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewMode, setViewMode] = useState('month') // month, week, day
  const [selectedDate, setSelectedDate] = useState(new Date())

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrevMonth = new Date(year, month, 0).getDate()

  // Group jobs by date
  const jobsByDate = jobs.reduce((acc, job) => {
    if (job.appliedDate) {
      const date = new Date(job.appliedDate).toDateString()
      if (!acc[date]) {
        acc[date] = []
      }
      acc[date].push(job)
    }
    return acc
  }, {})

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December']
  
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const goToToday = () => {
    setCurrentDate(new Date())
    setSelectedDate(new Date())
  }

  const goToPreviousDay = () => {
    const newDate = new Date(selectedDate)
    newDate.setDate(newDate.getDate() - 1)
    setSelectedDate(newDate)
    setCurrentDate(newDate)
  }

  const goToNextDay = () => {
    const newDate = new Date(selectedDate)
    newDate.setDate(newDate.getDate() + 1)
    setSelectedDate(newDate)
    setCurrentDate(newDate)
  }

  const goToPreviousWeek = () => {
    const newDate = new Date(currentDate)
    newDate.setDate(newDate.getDate() - 7)
    setCurrentDate(newDate)
  }

  const goToNextWeek = () => {
    const newDate = new Date(currentDate)
    newDate.setDate(newDate.getDate() + 7)
    setCurrentDate(newDate)
  }

  const goToPreviousYear = () => {
    setCurrentDate(new Date(year - 1, month, 1))
  }

  const goToNextYear = () => {
    setCurrentDate(new Date(year + 1, month, 1))
  }

  // Generate calendar days
  const calendarDays = []
  
  // Previous month days
  for (let i = firstDay - 1; i >= 0; i--) {
    calendarDays.push({
      day: daysInPrevMonth - i,
      isCurrentMonth: false,
      date: new Date(year, month - 1, daysInPrevMonth - i)
    })
  }
  
  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({
      day,
      isCurrentMonth: true,
      date: new Date(year, month, day)
    })
  }
  
  // Next month days to fill the grid
  const remainingDays = 42 - calendarDays.length
  for (let day = 1; day <= remainingDays; day++) {
    calendarDays.push({
      day,
      isCurrentMonth: false,
      date: new Date(year, month + 1, day)
    })
  }

  const isToday = (date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  return (
    <div className="h-screen flex flex-col bg-[#1a1a1a]">
      {/* Apple Calendar Style Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
        <div className="flex items-center space-x-4">
          <button
            onClick={goToToday}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-medium text-white transition-colors"
          >
            Today
          </button>
          <button
            onClick={() => {
              if (viewMode === 'day') goToPreviousDay()
              else if (viewMode === 'week') goToPreviousWeek()
              else if (viewMode === 'year') goToPreviousYear()
              else goToPreviousMonth()
            }}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-lg font-semibold min-w-[300px] text-center">
            {viewMode === 'day' && selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            {viewMode === 'week' && `Week of ${currentDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`}
            {viewMode === 'month' && `${monthNames[month]} ${year}`}
            {viewMode === 'year' && `${year}`}
          </h2>
          <button
            onClick={() => {
              if (viewMode === 'day') goToNextDay()
              else if (viewMode === 'week') goToNextWeek()
              else if (viewMode === 'year') goToNextYear()
              else goToNextMonth()
            }}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search"
              className="pl-9 pr-4 py-1.5 bg-gray-800 border border-gray-700 rounded-md text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center bg-gray-800 rounded-md p-1">
            <button
              onClick={() => setViewMode('day')}
              className={`px-3 py-1 text-xs rounded transition-colors ${
                viewMode === 'day' ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Day
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1 text-xs rounded transition-colors ${
                viewMode === 'week' ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setViewMode('month')}
              className={`px-3 py-1 text-xs rounded transition-colors ${
                viewMode === 'month' ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setViewMode('year')}
              className={`px-3 py-1 text-xs rounded transition-colors ${
                viewMode === 'year' ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Year
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Content */}
      <div className="flex-1 overflow-auto p-4">
        {viewMode === 'month' && (
          <>
            {/* Day Names */}
            <div className="grid grid-cols-7 border-b border-gray-800 pb-2 mb-2">
              {dayNames.map(day => (
                <div key={day} className="text-center text-xs font-medium text-gray-500 uppercase">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-px bg-gray-800">
          {calendarDays.map((dayInfo, index) => {
            const dateString = dayInfo.date.toDateString()
            const dayJobs = jobsByDate[dateString] || []
            const hasJobs = dayJobs.length > 0
            const isTodayDate = isToday(dayInfo.date)

            return (
              <div
                key={index}
                className={`min-h-[120px] p-2 transition-colors ${
                  dayInfo.isCurrentMonth
                    ? 'bg-[#1a1a1a] hover:bg-[#222]'
                    : 'bg-[#0f0f0f]'
                }`}
              >
                <div className={`text-sm mb-2 ${
                  isTodayDate 
                    ? 'w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold'
                    : dayInfo.isCurrentMonth ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {dayInfo.day}
                </div>
                
                {hasJobs && (
                  <div className="space-y-1">
                    {dayJobs.slice(0, 3).map((job, idx) => (
                      <div
                        key={idx}
                        className="bg-blue-600 rounded px-2 py-1 text-xs text-white truncate cursor-pointer hover:bg-blue-700 transition-colors"
                        title={`${job.company} - ${job.position}`}
                      >
                        {job.company}
                      </div>
                    ))}
                    {dayJobs.length > 3 && (
                      <div className="text-xs text-gray-500 px-2">
                        +{dayJobs.length - 3} more
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
            </div>
          </>
        )}

        {/* Other view modes placeholder */}
        {viewMode === 'day' && (
          <div className="text-center text-gray-400 py-20">
            <p className="text-lg">Day view</p>
            <p className="text-sm mt-2">Showing jobs for selected day</p>
          </div>
        )}

        {viewMode === 'week' && (
          <div className="text-center text-gray-400 py-20">
            <p className="text-lg">Week view</p>
            <p className="text-sm mt-2">Showing jobs for current week</p>
          </div>
        )}

        {viewMode === 'year' && (
          <div className="text-center text-gray-400 py-20">
            <p className="text-lg">Year view</p>
            <p className="text-sm mt-2">Showing jobs for {year}</p>
          </div>
        )}
      </div>
    </div>
  )
}
