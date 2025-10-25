import { useState } from 'react'
import { X, Grid3x3, LayoutGrid, Calendar as CalendarIcon, List as ListIcon, PieChart, FileText, Map as MapIcon, Image, ArrowLeft, Check } from 'lucide-react'

export default function LayoutModal({ isOpen, onClose, currentLayout, onLayoutChange, loadLimit, setLoadLimit }) {
  const [isLoadLimitExpanded, setIsLoadLimitExpanded] = useState(false)
  
  if (!isOpen) return null

  const layouts = [
    { id: 'table', icon: Grid3x3, label: 'Table' },
    { id: 'board', icon: LayoutGrid, label: 'Board' },
    { id: 'timeline', icon: FileText, label: 'Timeline' },
    { id: 'calendar', icon: CalendarIcon, label: 'Calendar' },
    { id: 'list', icon: ListIcon, label: 'List' },
    { id: 'chart', icon: PieChart, label: 'Chart' },
    { id: 'map', icon: MapIcon, label: 'Map' }
  ]

  const handleLayoutSelect = (layoutId) => {
    onLayoutChange(layoutId)
    onClose()
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div 
        className="bg-[#2a2a2a] rounded-xl shadow-2xl w-[420px] border border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-700 rounded"
            >
              <ArrowLeft size={18} className="text-gray-400" />
            </button>
            <h2 className="text-base font-semibold text-white">Layout</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-700 rounded text-gray-400"
          >
            <X size={18} />
          </button>
        </div>

        {/* Layout Grid */}
        <div className="p-6">
          <div className="grid grid-cols-3 gap-3 mb-3">
            {layouts.map((layout) => {
              const Icon = layout.icon
              const isActive = currentLayout === layout.id
              
              return (
                <button
                  key={layout.id}
                  onClick={() => handleLayoutSelect(layout.id)}
                  className={`flex flex-col items-center justify-center p-4 rounded-lg border transition-all ${
                    isActive
                      ? 'border-blue-500 bg-blue-900/20'
                      : 'border-gray-700 hover:bg-gray-700/50'
                  }`}
                >
                  <Icon 
                    size={24} 
                    className={isActive ? 'text-blue-400' : 'text-gray-400'}
                  />
                  <span className={`text-sm mt-2 ${
                    isActive ? 'text-white' : 'text-gray-300'
                  }`}>
                    {layout.label}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Additional Options */}
          <div className="mt-6 pt-6 border-t border-gray-700 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-white">Show data source titles</span>
              <div className="relative">
                <input type="checkbox" className="sr-only" defaultChecked />
                <div className="w-9 h-5 bg-blue-600 rounded-full"></div>
                <div className="absolute left-5 top-0.5 w-4 h-4 bg-white rounded-full transition"></div>
              </div>
            </div>

            <div>
              <button 
                onClick={() => setIsLoadLimitExpanded(!isLoadLimitExpanded)}
                className="w-full flex items-center justify-between p-3 hover:bg-gray-700/50 rounded-lg transition-colors text-left"
              >
                <span className="text-sm text-white">Load limit</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400">{loadLimit || 50}</span>
                  <span className={`text-gray-500 transform transition-transform ${isLoadLimitExpanded ? 'rotate-90' : ''}`}>›</span>
                </div>
              </button>
              
              {isLoadLimitExpanded && (
                <div className="mt-2 ml-4 space-y-1">
                  {[10, 25, 50, 100].map((limit) => (
                    <button
                      key={limit}
                      onClick={() => {
                        setLoadLimit && setLoadLimit(limit)
                        setIsLoadLimitExpanded(false)
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded transition-colors ${
                        (loadLimit || 50) === limit
                          ? 'bg-blue-900/20 border border-blue-500'
                          : 'hover:bg-gray-700/50'
                      }`}
                    >
                      <span className="text-sm text-gray-300">{limit} items</span>
                      {(loadLimit || 50) === limit && <Check size={14} className="text-blue-400" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
