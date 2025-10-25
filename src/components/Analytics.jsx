import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, Target, AlertCircle, Award, Clock } from 'lucide-react'

const STATUS_COLORS = {
  'Applied': '#3B82F6',
  'Phone Screen': '#8B5CF6',
  'Technical Interview': '#EAB308',
  'Onsite Interview': '#F97316',
  'Offer': '#10B981',
  'Rejected': '#EF4444',
  'Withdrawn': '#6B7280'
}

export default function Analytics({ jobs }) {
  // Calculate statistics
  const totalApplications = jobs.length
  const rejections = jobs.filter(job => job.status === 'Rejected').length
  const offers = jobs.filter(job => job.status === 'Offer').length
  const inProgress = jobs.filter(job => 
    !['Rejected', 'Withdrawn', 'Offer'].includes(job.status)
  ).length
  
  const responseRate = totalApplications > 0 
    ? ((totalApplications - jobs.filter(j => j.status === 'Applied').length) / totalApplications * 100).toFixed(1)
    : 0
  
  const offerRate = totalApplications > 0 
    ? (offers / totalApplications * 100).toFixed(1)
    : 0
  
  const rejectionRate = totalApplications > 0 
    ? (rejections / totalApplications * 100).toFixed(1)
    : 0

  // Prepare data for charts
  const statusData = Object.keys(STATUS_COLORS).map(status => ({
    name: status,
    value: jobs.filter(job => job.status === status).length
  })).filter(item => item.value > 0)

  const companyData = jobs.reduce((acc, job) => {
    const existing = acc.find(item => item.company === job.company)
    if (existing) {
      existing.applications += 1
    } else {
      acc.push({ company: job.company, applications: 1 })
    }
    return acc
  }, []).sort((a, b) => b.applications - a.applications).slice(0, 10)

  const StatCard = ({ icon: Icon, title, value, subtitle, color, trend }) => (
    <div className="bg-[#2a2a2a] rounded-xl border border-gray-700 p-6">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={24} className="text-white" />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 text-sm font-medium ${
            trend > 0 ? 'text-green-400' : 'text-red-400'
          }`}>
            {trend > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span>{Math.abs(trend)}%</span>
          </div>
        )}
      </div>
      <div>
        <h3 className="text-3xl font-bold text-white mb-1">{value}</h3>
        <p className="text-sm font-semibold text-gray-300">{title}</p>
        {subtitle && (
          <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
        )}
      </div>
    </div>
  )

  if (totalApplications === 0) {
    return (
      <div className="bg-[#2a2a2a] rounded-xl border border-gray-700 p-12 text-center">
        <div className="max-w-md mx-auto">
          <div className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart size={48} className="text-purple-400" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">No data yet</h3>
          <p className="text-gray-400">
            Add some job applications to see your analytics and track your progress.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Target}
          title="Total Applications"
          value={totalApplications}
          subtitle="All time"
          color="bg-gradient-to-br from-blue-500 to-blue-600"
        />
        <StatCard
          icon={Clock}
          title="In Progress"
          value={inProgress}
          subtitle={`${responseRate}% response rate`}
          color="bg-gradient-to-br from-purple-500 to-purple-600"
        />
        <StatCard
          icon={Award}
          title="Offers"
          value={offers}
          subtitle={`${offerRate}% offer rate`}
          color="bg-gradient-to-br from-green-500 to-green-600"
        />
        <StatCard
          icon={AlertCircle}
          title="Rejections"
          value={rejections}
          subtitle={`${rejectionRate}% rejection rate`}
          color="bg-gradient-to-br from-red-500 to-red-600"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <div className="bg-[#2a2a2a] rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-bold text-white mb-4">Application Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                style={{ fill: '#fff' }}
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Companies */}
        {companyData.length > 0 && (
          <div className="bg-[#2a2a2a] rounded-xl border border-gray-700 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Top Companies Applied</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={companyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="company" angle={-45} textAnchor="end" height={100} stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #374151', color: '#fff' }} />
                <Bar dataKey="applications" fill="#3B82F6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Detailed Breakdown */}
      <div className="bg-[#2a2a2a] rounded-xl border border-gray-700 p-6">
        <h3 className="text-lg font-bold text-white mb-4">Detailed Breakdown</h3>
        <div className="space-y-3">
          {statusData.map(({ name, value }) => {
            const percentage = ((value / totalApplications) * 100).toFixed(1)
            return (
              <div key={name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-gray-300">{name}</span>
                  <span className="text-sm font-semibold text-white">
                    {value} ({percentage}%)
                  </span>
                </div>
                <div className="w-full bg-[#1a1a1a] rounded-full h-2.5">
                  <div
                    className="h-2.5 rounded-full transition-all duration-500"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: STATUS_COLORS[name]
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
