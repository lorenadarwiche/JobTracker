import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, Area, AreaChart } from 'recharts'

const COLOR_SCHEMES = {
  auto: {
    'To apply': '#10B981',
    'Applied': '#F59E0B',
    'Offer': '#3B82F6'
  },
  blue: {
    'To apply': '#3B82F6',
    'Applied': '#60A5FA',
    'Offer': '#93C5FD'
  },
  green: {
    'To apply': '#10B981',
    'Applied': '#34D399',
    'Offer': '#6EE7B7'
  },
  purple: {
    'To apply': '#8B5CF6',
    'Applied': '#A78BFA',
    'Offer': '#C4B5FD'
  },
  red: {
    'To apply': '#EF4444',
    'Applied': '#F87171',
    'Offer': '#FCA5A5'
  }
}

export default function ChartView({ jobs, chartType = 'pie', chartColors = 'auto', showDataSource = 'status', chartSize = 'medium', stageFilter = 'all' }) {
  // Note: The entire chart view is wrapped in a div with id="chart-container" for export functionality
  // Get color scheme
  const colors = COLOR_SCHEMES[chartColors] || COLOR_SCHEMES.auto

  // Filter jobs by stage if applicable
  let filteredJobs = jobs
  if (stageFilter !== 'all' && showDataSource === 'status') {
    filteredJobs = jobs.filter(job => job.status === stageFilter)
  }

  // Prepare data based on showDataSource
  let chartData = []
  let timeSeriesData = [] // For bar/line charts with status showing dates
  
  if (showDataSource === 'status') {
    // For pie chart or when not time-series
    if (chartType === 'pie') {
      chartData = ['To apply', 'Applied', 'Offer'].map(status => ({
        name: status,
        value: jobs.filter(job => job.status === status).length,
        color: colors[status]
      })).filter(item => item.value > 0)
    } else {
      // For bar/line charts, group by date
      const dateGroups = {}
      filteredJobs.forEach(job => {
        if (job.appliedDate) {
          const date = new Date(job.appliedDate).toLocaleDateString()
          if (!dateGroups[date]) {
            dateGroups[date] = { 'To apply': 0, 'Applied': 0, 'Offer': 0 }
          }
          dateGroups[date][job.status] = (dateGroups[date][job.status] || 0) + 1
        }
      })
      
      // Convert to array and sort by date
      timeSeriesData = Object.entries(dateGroups)
        .map(([date, stages]) => ({
          date,
          'To apply': stages['To apply'],
          'Applied': stages['Applied'],
          'Offer': stages['Offer']
        }))
        .sort((a, b) => new Date(a.date) - new Date(b.date))
    }
  } else if (showDataSource === 'company') {
    const companyCounts = {}
    filteredJobs.forEach(job => {
      companyCounts[job.company] = (companyCounts[job.company] || 0) + 1
    })
    chartData = Object.entries(companyCounts).map(([company, count], idx) => ({
      name: company,
      value: count,
      color: Object.values(colors)[idx % 3]
    }))
  } else if (showDataSource === 'position') {
    const positionCounts = {}
    filteredJobs.forEach(job => {
      const pos = job.position || 'Unknown'
      positionCounts[pos] = (positionCounts[pos] || 0) + 1
    })
    chartData = Object.entries(positionCounts).map(([position, count], idx) => ({
      name: position,
      value: count,
      color: Object.values(colors)[idx % 3]
    }))
  } else if (showDataSource === 'date') {
    const dateCounts = {}
    filteredJobs.forEach(job => {
      if (job.appliedDate) {
        const date = new Date(job.appliedDate).toLocaleDateString()
        dateCounts[date] = (dateCounts[date] || 0) + 1
      }
    })
    chartData = Object.entries(dateCounts)
      .map(([date, count], idx) => ({
        name: date,
        value: count,
        color: Object.values(colors)[idx % 3]
      }))
      .sort((a, b) => new Date(a.name) - new Date(b.name))
  } else if (showDataSource === 'link') {
    const linkCounts = {}
    filteredJobs.forEach(job => {
      const link = job.link ? (job.link.length > 20 ? job.link.substring(0, 20) + '...' : job.link) : 'No Link'
      linkCounts[link] = (linkCounts[link] || 0) + 1
    })
    chartData = Object.entries(linkCounts).map(([link, count], idx) => ({
      name: link,
      value: count,
      color: Object.values(colors)[idx % 3]
    }))
  } else if (showDataSource === 'location') {
    const locationCounts = {}
    filteredJobs.forEach(job => {
      const loc = job.location || 'Unknown'
      locationCounts[loc] = (locationCounts[loc] || 0) + 1
    })
    chartData = Object.entries(locationCounts).map(([location, count], idx) => ({
      name: location,
      value: count,
      color: Object.values(colors)[idx % 3]
    }))
  }

  const total = jobs.length

  // Get size dimensions
  const sizeConfig = {
    small: { width: 300, height: 300, innerRadius: 90, outerRadius: 120 },
    medium: { width: 400, height: 400, innerRadius: 120, outerRadius: 160 },
    large: { width: 500, height: 500, innerRadius: 150, outerRadius: 200 }
  }
  const size = sizeConfig[chartSize] || sizeConfig.medium

  // Render Vertical Bar Chart
  if (chartType === 'bar') {
    // Time series chart for status data
    if (showDataSource === 'status' && timeSeriesData.length > 0) {
      return (
        <div id="chart-container" className="flex flex-col items-center justify-center py-12 w-full">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9CA3AF" angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#9CA3AF" allowDecimals={false} domain={[0, 'auto']} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
              <Legend />
              {stageFilter === 'all' ? (
                <>
                  <Bar dataKey="To apply" fill={colors['To apply']} />
                  <Bar dataKey="Applied" fill={colors['Applied']} />
                  <Bar dataKey="Offer" fill={colors['Offer']} />
                </>
              ) : (
                <Bar dataKey={stageFilter} fill={colors[stageFilter]} />
              )}
            </BarChart>
          </ResponsiveContainer>
        </div>
      )
    }
    
    // Regular bar chart for other data sources
    return (
      <div id="chart-container" className="flex flex-col items-center justify-center py-12 w-full">
        {total === 0 ? (
          <div className="text-center">
            <p className="text-gray-400 text-lg">No data yet</p>
            <p className="text-gray-500 text-sm mt-2">Add job applications to see your chart</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" allowDecimals={false} domain={[0, 'auto']} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
              <Bar dataKey="value" fill="#3B82F6">
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    )
  }

  // Render Horizontal Bar Chart
  if (chartType === 'horizontalBar') {
    // Time series chart for status data (horizontal)
    if (showDataSource === 'status' && timeSeriesData.length > 0) {
      return (
        <div className="flex flex-col items-center justify-center py-12 w-full">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={timeSeriesData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" stroke="#9CA3AF" />
              <YAxis type="category" dataKey="date" stroke="#9CA3AF" width={100} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
              <Legend />
              {stageFilter === 'all' ? (
                <>
                  <Bar dataKey="To apply" fill={colors['To apply']} />
                  <Bar dataKey="Applied" fill={colors['Applied']} />
                  <Bar dataKey="Offer" fill={colors['Offer']} />
                </>
              ) : (
                <Bar dataKey={stageFilter} fill={colors[stageFilter]} />
              )}
            </BarChart>
          </ResponsiveContainer>
        </div>
      )
    }
    
    // Regular horizontal bar chart for other data sources
    return (
      <div className="flex flex-col items-center justify-center py-12 w-full">
        {total === 0 ? (
          <div className="text-center">
            <p className="text-gray-400 text-lg">No data yet</p>
            <p className="text-gray-500 text-sm mt-2">Add job applications to see your chart</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" stroke="#9CA3AF" />
              <YAxis type="category" dataKey="name" stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
              <Bar dataKey="value" fill="#3B82F6">
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    )
  }

  // Render Line Chart with Area Fill
  if (chartType === 'line') {
    // Time series chart for status data
    if (showDataSource === 'status' && timeSeriesData.length > 0) {
      return (
        <div id="chart-container" className="flex flex-col items-center justify-center py-12 w-full">
          <ResponsiveContainer width="80%" height={350}>
            <AreaChart data={timeSeriesData} margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
              <defs>
                <linearGradient id="colorToApply" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors['To apply']} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={colors['To apply']} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorApplied" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors['Applied']} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={colors['Applied']} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorOffer" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors['Offer']} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={colors['Offer']} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis 
                dataKey="date" 
                stroke="#9CA3AF" 
                tick={{ fontSize: 11 }} 
                height={60}
                interval="preserveStartEnd"
              />
              <YAxis stroke="#9CA3AF" allowDecimals={false} domain={['dataMin', 'dataMax']} width={40} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
              <Legend wrapperStyle={{ paddingTop: '10px' }} />
              {stageFilter === 'all' ? (
                <>
                  <Area type="linear" dataKey="To apply" stroke={colors['To apply']} strokeWidth={2} fill="url(#colorToApply)" dot={{ fill: colors['To apply'], r: 3 }} />
                  <Area type="linear" dataKey="Applied" stroke={colors['Applied']} strokeWidth={2} fill="url(#colorApplied)" dot={{ fill: colors['Applied'], r: 3 }} />
                  <Area type="linear" dataKey="Offer" stroke={colors['Offer']} strokeWidth={2} fill="url(#colorOffer)" dot={{ fill: colors['Offer'], r: 3 }} />
                </>
              ) : (
                <Area type="linear" dataKey={stageFilter} stroke={colors[stageFilter]} strokeWidth={2} fill={`url(#color${stageFilter.replace(' ', '')})`} dot={{ fill: colors[stageFilter], r: 3 }} />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )
    }
    
    // Regular line chart for other data sources
    return (
      <div id="chart-container" className="flex flex-col items-center justify-center py-12 w-full">
        {total === 0 ? (
          <div className="text-center">
            <p className="text-gray-400 text-lg">No data yet</p>
            <p className="text-gray-500 text-sm mt-2">Add job applications to see your chart</p>
          </div>
        ) : (
          <ResponsiveContainer width="80%" height={350}>
            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis 
                dataKey="name" 
                stroke="#9CA3AF" 
                tick={{ fontSize: 11 }} 
                height={60}
                interval="preserveStartEnd"
              />
              <YAxis stroke="#9CA3AF" allowDecimals={false} domain={['dataMin', 'dataMax']} width={40} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
              <Area type="linear" dataKey="value" stroke="#3B82F6" strokeWidth={2} fill="url(#colorValue)" dot={{ fill: '#3B82F6', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    )
  }

  // Render Pie Chart (default)
  return (
    <div id="chart-container" className="flex flex-col items-center justify-center py-12">
      {total === 0 ? (
        <div className="text-center">
          <p className="text-gray-400 text-lg">No data yet</p>
          <p className="text-gray-500 text-sm mt-2">Add job applications to see your chart</p>
        </div>
      ) : (
        <div className="relative">
          {/* Chart Container */}
          <div className="relative" style={{ width: `${size.width}px`, height: `${size.height}px` }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={size.innerRadius}
                  outerRadius={size.outerRadius}
                  paddingAngle={0}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            {/* Center Label */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <div className="text-6xl font-bold text-white">{total}</div>
              <div className="text-sm text-gray-400 mt-1">Total</div>
            </div>

            {/* Percentage Labels */}
            {chartData.map((entry, index) => {
              const percentage = ((entry.value / total) * 100).toFixed(0)
              // Calculate position for each label
              let angle = 0
              let prevTotal = 0
              for (let i = 0; i < index; i++) {
                prevTotal += chartData[i].value
              }
              angle = ((prevTotal + entry.value / 2) / total) * 360 - 90
              const radian = (angle * Math.PI) / 180
              const midRadius = (size.innerRadius + size.outerRadius) / 2
              const x = size.width / 2 + midRadius * Math.cos(radian)
              const y = size.height / 2 + midRadius * Math.sin(radian)
              
              return (
                <div
                  key={entry.name}
                  className="absolute text-[10px] font-medium text-white pointer-events-none"
                  style={{
                    left: `${x}px`,
                    top: `${y}px`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  {percentage}%
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center space-x-8 mt-8 flex-wrap">
            {chartData.map((entry, index) => {
              const percentage = ((entry.value / total) * 100).toFixed(0)
              return (
                <div key={entry.name} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: entry.color }}
                  ></div>
                  <span className="text-sm text-gray-300">{entry.name}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
