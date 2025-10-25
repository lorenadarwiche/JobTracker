import { X, MoreHorizontal, Calendar, Link2, MapPin, Info, Loader } from 'lucide-react'
import { useState } from 'react'

export default function SortModal({ isOpen, onClose, sortField, setSortField, sortDirection, setSortDirection }) {
  if (!isOpen) return null

  const sortOptions = [
    { id: 'company', label: 'Company', icon: 'Aa' },
    { id: 'appliedDate', label: 'Date', icon: Calendar },
    { id: 'link', label: 'Link', icon: Link2 },
    { id: 'location', label: 'Place', icon: MapPin },
    { id: 'position', label: 'Position', icon: Info },
    { id: 'status', label: 'Stage', icon: Loader }
  ]

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div 
        className="bg-[#2a2a2a] rounded-lg shadow-xl w-[500px] border border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-lg font-semibold text-white">Sort</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-700 rounded text-gray-400"
          >
            <X size={18} />
          </button>
        </div>

        {/* Sort Controls */}
        <div className="p-4">
          <div className="flex items-center space-x-2 mb-4">
            {/* Sort Field Dropdown */}
            <select
              value={sortField}
              onChange={(e) => setSortField(e.target.value)}
              className="flex-1 px-4 py-2 bg-[#1a1a1a] border border-gray-700 rounded-lg text-sm text-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="status">Stage</option>
              <option value="company">Company</option>
              <option value="position">Position</option>
              <option value="appliedDate">Date</option>
              <option value="location">Place</option>
            </select>

            {/* Sort Direction Dropdown */}
            <select
              value={sortDirection}
              onChange={(e) => setSortDirection(e.target.value)}
              className="px-4 py-2 bg-[#1a1a1a] border border-gray-700 rounded-lg text-sm text-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>

          {/* Sort Options List */}
          <div className="space-y-1">
            {sortOptions.map((option) => {
              const Icon = option.icon
              const isSelected = sortField === option.id
              
              return (
                <button
                  key={option.id}
                  onClick={() => setSortField(option.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    isSelected
                      ? 'bg-blue-600/20 text-white'
                      : 'text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {typeof Icon === 'string' ? (
                    <span className="text-lg font-bold w-5">{Icon}</span>
                  ) : (
                    <Icon size={18} className="text-gray-400" />
                  )}
                  <span>{option.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
