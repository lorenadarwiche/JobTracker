import { MapPin } from 'lucide-react'

export default function MapView({ jobs }) {
  // Group jobs by location
  const locationGroups = jobs.reduce((acc, job) => {
    const location = job.location || 'Unknown Location'
    if (!acc[location]) {
      acc[location] = []
    }
    acc[location].push(job)
    return acc
  }, {})

  // Simple coordinate mapping for demonstration (in production, use geocoding API)
  const locationCoordinates = {
    'San Francisco': { x: 20, y: 40 },
    'New York': { x: 75, y: 30 },
    'Austin': { x: 50, y: 60 },
    'Seattle': { x: 15, y: 20 },
    'Boston': { x: 80, y: 25 },
    'Los Angeles': { x: 15, y: 55 },
    'Chicago': { x: 60, y: 35 },
    'Denver': { x: 40, y: 45 },
    'Remote': { x: 50, y: 50 },
    'Unknown Location': { x: 50, y: 50 }
  }

  return (
    <div className="bg-[#2a2a2a] rounded-lg border border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Application Locations</h3>
      
      {/* Map Container */}
      <div className="relative bg-[#1a1a1a] rounded-lg border border-gray-700 h-[500px] mb-6">
        {/* Simple map background */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <rect width="100" height="100" fill="#2a2a2a" />
            {/* Grid lines */}
            {[...Array(10)].map((_, i) => (
              <g key={i}>
                <line x1={i * 10} y1="0" x2={i * 10} y2="100" stroke="#444" strokeWidth="0.2" />
                <line x1="0" y1={i * 10} x2="100" y2={i * 10} stroke="#444" strokeWidth="0.2" />
              </g>
            ))}
          </svg>
        </div>

        {/* Location Pins */}
        {Object.entries(locationGroups).map(([location, jobList]) => {
          const coords = locationCoordinates[location] || locationCoordinates['Unknown Location']
          const count = jobList.length
          
          return (
            <div
              key={location}
              className="absolute transform -translate-x-1/2 -translate-y-full group cursor-pointer"
              style={{
                left: `${coords.x}%`,
                top: `${coords.y}%`
              }}
            >
              {/* Pin */}
              <div className="relative flex flex-col items-center">
                <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm shadow-lg">
                  {count}
                </div>
                <MapPin className="text-blue-600 -mt-1" size={20} fill="currentColor" />
                
                {/* Tooltip on hover */}
                <div className="absolute bottom-full mb-2 hidden group-hover:block bg-[#2a2a2a] border border-gray-700 rounded-lg p-3 shadow-xl min-w-[200px] z-10">
                  <div className="text-white font-semibold mb-2">{location}</div>
                  <div className="text-sm text-gray-400 mb-2">{count} application{count !== 1 ? 's' : ''}</div>
                  <div className="space-y-1">
                    {jobList.slice(0, 3).map((job, idx) => (
                      <div key={idx} className="text-xs text-gray-300">
                        • {job.company} - {job.position}
                      </div>
                    ))}
                    {jobList.length > 3 && (
                      <div className="text-xs text-gray-500">
                        +{jobList.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Location List */}
      <div>
        <h4 className="text-sm font-semibold text-gray-400 mb-3">Locations</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {Object.entries(locationGroups).map(([location, jobList]) => (
            <div
              key={location}
              className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-3 hover:border-gray-600 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <MapPin size={16} className="text-blue-400" />
                  <span className="text-white font-medium">{location}</span>
                </div>
                <span className="text-blue-400 text-sm font-semibold">{jobList.length}</span>
              </div>
              <div className="text-xs text-gray-400">
                {jobList.slice(0, 2).map(job => job.company).join(', ')}
                {jobList.length > 2 && ` +${jobList.length - 2} more`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
