import { useState } from 'react'
import { X, Clock, Grid3x3, List, Calendar, Image, PieChart as PieChartIcon, FileText, Map, BarChart2, TrendingUp, Info, ChevronRight, Eye, Lock, Link2, Copy, Trash2, HelpCircle, Check, Download } from 'lucide-react'
import LayoutModal from './LayoutModal'

export default function ViewSettings({ isOpen, onClose, viewMode, onViewModeChange, currentLayout, onLayoutChange, chartType, setChartType, chartColors, setChartColors, showDataSource, setShowDataSource, chartSize, setChartSize, stageFilter, setStageFilter, loadLimit, setLoadLimit, onExportCSV, onExportXLSX, onExportChartJPEG, onExportChartPNG, onExportChartPDF }) {
  const [isColorExpanded, setIsColorExpanded] = useState(false)
  const [isMoreStyleExpanded, setIsMoreStyleExpanded] = useState(false)
  const [isLayoutModalOpen, setIsLayoutModalOpen] = useState(false)
  const [isSaveExpanded, setIsSaveExpanded] = useState(false)
  const [isWhatToShowExpanded, setIsWhatToShowExpanded] = useState(false)
  
  if (!isOpen) return null

  const chartTypes = [
    { id: 'bar', icon: BarChart2, label: 'Bar' },
    { id: 'line', icon: TrendingUp, label: 'Line' },
    { id: 'pie', icon: PieChartIcon, label: 'Pie' }
  ]

  const colorOptions = [
    { id: 'auto', label: 'Auto', colors: ['#10B981', '#F59E0B', '#3B82F6'] },
    { id: 'blue', label: 'Blue', colors: ['#3B82F6', '#60A5FA', '#93C5FD'] },
    { id: 'green', label: 'Green', colors: ['#10B981', '#34D399', '#6EE7B7'] },
    { id: 'purple', label: 'Purple', colors: ['#8B5CF6', '#A78BFA', '#C4B5FD'] },
    { id: 'red', label: 'Red', colors: ['#EF4444', '#F87171', '#FCA5A5'] }
  ]

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-end z-50"
      onClick={onClose}
    >
      <div 
        className="bg-[#2a2a2a] border border-gray-700 rounded-lg shadow-2xl w-96 m-4 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-[#2a2a2a] border-b border-gray-700 px-4 py-3 flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">View settings</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-700 rounded text-gray-400"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Grouped by stage */}
          <button className="w-full flex items-center justify-between p-3 hover:bg-gray-700/50 rounded-lg transition-colors">
            <div className="flex items-center space-x-2">
              <Clock size={16} className="text-gray-400" />
              <span className="text-sm text-white">Grouped by stage</span>
            </div>
            <Info size={16} className="text-gray-500" />
          </button>

          {/* Layout */}
          <button 
            onClick={() => setIsLayoutModalOpen(true)}
            className="w-full flex items-center justify-between p-3 hover:bg-gray-700/50 rounded-lg transition-colors"
          >
            <div className="flex items-center space-x-2">
              <Clock size={16} className="text-gray-400" />
              <span className="text-sm text-white">Layout</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400 capitalize">{currentLayout || 'Chart'}</span>
              <ChevronRight size={16} className="text-gray-500" />
            </div>
          </button>

          {/* Chart type - Only show when layout is chart */}
          {currentLayout === 'chart' && (
            <div>
              <h3 className="text-xs font-medium text-gray-500 mb-3 px-3">Chart type</h3>
              <div className="grid grid-cols-4 gap-2">
                {chartTypes.map((type) => {
                  const Icon = type.icon
                  const isActive = chartType === type.id
                  return (
                    <button
                      key={type.id}
                      onClick={() => setChartType && setChartType(type.id)}
                      className={`flex flex-col items-center justify-center p-4 rounded-lg border transition-colors ${
                        isActive
                          ? 'border-blue-500 bg-blue-900/20'
                          : 'border-gray-700 hover:bg-gray-700/50'
                      }`}
                    >
                      <Icon size={20} className={isActive ? 'text-blue-400' : 'text-gray-400'} />
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* X axis - Only show for chart layout */}
          {currentLayout === 'chart' && (
            <div>
              <h3 className="text-xs font-medium text-gray-500 mb-3 px-3">X axis</h3>
            
            {/* What to show (X axis) */}
            <div>
              <button 
                onClick={() => setIsWhatToShowExpanded(!isWhatToShowExpanded)}
                className="w-full flex items-center justify-between p-3 hover:bg-gray-700/50 rounded-lg transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-white">What to show</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400 capitalize">{showDataSource === 'status' ? 'Stage' : showDataSource}</span>
                  <ChevronRight size={16} className={`text-gray-500 transform transition-transform ${isWhatToShowExpanded ? 'rotate-90' : ''}`} />
                </div>
              </button>
              
              {isWhatToShowExpanded && (
                <div className="mt-2 ml-8 space-y-1">
                  <button
                    onClick={() => setShowDataSource && setShowDataSource('company')}
                    className={`w-full flex items-center justify-between p-2 rounded transition-colors ${
                      showDataSource === 'company' 
                        ? 'bg-blue-900/20 border border-blue-500' 
                        : 'hover:bg-gray-700/50'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold">Aa</span>
                      <span className="text-sm text-white">Company</span>
                    </div>
                    {showDataSource === 'company' && <Check size={14} className="text-blue-400" />}
                  </button>
                  <button
                    onClick={() => setShowDataSource && setShowDataSource('date')}
                    className={`w-full flex items-center justify-between p-2 rounded transition-colors ${
                      showDataSource === 'date' 
                        ? 'bg-blue-900/20 border border-blue-500' 
                        : 'hover:bg-gray-700/50'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Calendar size={14} className="text-gray-400" />
                      <span className="text-sm text-white">Date</span>
                    </div>
                    {showDataSource === 'date' && <Check size={14} className="text-blue-400" />}
                  </button>
                  <button
                    onClick={() => setShowDataSource && setShowDataSource('link')}
                    className={`w-full flex items-center justify-between p-2 rounded transition-colors ${
                      showDataSource === 'link' 
                        ? 'bg-blue-900/20 border border-blue-500' 
                        : 'hover:bg-gray-700/50'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Link2 size={14} className="text-gray-400" />
                      <span className="text-sm text-white">Link</span>
                    </div>
                    {showDataSource === 'link' && <Check size={14} className="text-blue-400" />}
                  </button>
                  <button
                    onClick={() => setShowDataSource && setShowDataSource('position')}
                    className={`w-full flex items-center justify-between p-2 rounded transition-colors ${
                      showDataSource === 'position' 
                        ? 'bg-blue-900/20 border border-blue-500' 
                        : 'hover:bg-gray-700/50'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Info size={14} className="text-gray-400" />
                      <span className="text-sm text-white">Position</span>
                    </div>
                    {showDataSource === 'position' && <Check size={14} className="text-blue-400" />}
                  </button>
                  <button
                    onClick={() => setShowDataSource && setShowDataSource('status')}
                    className={`w-full flex items-center justify-between p-2 rounded transition-colors ${
                      showDataSource === 'status' 
                        ? 'bg-blue-900/20 border border-blue-500' 
                        : 'hover:bg-gray-700/50'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <ChevronRight size={14} className="text-gray-400" />
                      <span className="text-sm text-white">Stage</span>
                    </div>
                    {showDataSource === 'status' && <Check size={14} className="text-blue-400" />}
                  </button>
                </div>
              )}
            </div>
            </div>
          )}

          {/* Style Section - Only show for chart layout */}
          {currentLayout === 'chart' && (
            <div className="space-y-2">
              <h3 className="text-xs font-medium text-gray-500 mb-3 px-3">Style</h3>
            
            {/* Color */}
            <div>
              <button 
                onClick={() => setIsColorExpanded(!isColorExpanded)}
                className="w-full flex items-center justify-between p-3 hover:bg-gray-700/50 rounded-lg transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                  <span className="text-sm text-white">Color</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400">
                    {chartColors === 'auto' ? 'Auto' : chartColors.charAt(0).toUpperCase() + chartColors.slice(1)}
                  </span>
                  <ChevronRight size={16} className={`transform transition-transform ${isColorExpanded ? 'rotate-90' : ''}`} />
                </div>
              </button>
              
              {isColorExpanded && (
                <div className="mt-2 space-y-1">
                  {colorOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setChartColors && setChartColors(option.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                        chartColors === option.id
                          ? 'bg-blue-900/20 border border-blue-500'
                          : 'bg-gray-800 hover:bg-gray-700'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="flex space-x-1">
                          {option.colors.map((color, idx) => (
                            <div
                              key={idx}
                              className="w-3 h-3 rounded-sm"
                              style={{ backgroundColor: color }}
                            ></div>
                          ))}
                        </div>
                        <span className="text-sm text-white">{option.label}</span>
                      </div>
                      {chartColors === option.id && <Check size={16} className="text-blue-400" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* More style options - Only show for pie charts */}
            {currentLayout === 'chart' && chartType === 'pie' && (
              <div>
                <button 
                  onClick={() => setIsMoreStyleExpanded(!isMoreStyleExpanded)}
                  className="w-full flex items-center justify-between p-3 hover:bg-gray-700/50 rounded-lg transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-white">More style options</span>
                  </div>
                  <ChevronRight size={16} className={`text-gray-500 transform transition-transform ${isMoreStyleExpanded ? 'rotate-90' : ''}`} />
                </button>
                
                {isMoreStyleExpanded && (
                  <div className="mt-2 ml-8 space-y-3">
                    {/* Size */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-400">Size</span>
                        <span className="text-xs text-gray-400 capitalize">{chartSize}</span>
                      </div>
                      <div className="space-y-1">
                        {['small', 'medium', 'large'].map((size) => (
                          <button
                            key={size}
                            onClick={() => setChartSize && setChartSize(size)}
                            className={`w-full flex items-center justify-between p-2 rounded transition-colors ${
                              chartSize === size
                                ? 'bg-blue-900/20 border border-blue-500'
                                : 'hover:bg-gray-700/50'
                            }`}
                          >
                            <span className="text-sm text-gray-300 capitalize">{size}</span>
                            {chartSize === size && <Check size={14} className="text-blue-400" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            </div>
          )}

          {/* Actions - Only show for chart and table layouts */}
          {(currentLayout === 'chart' || currentLayout === 'table') && (
            <div className="border-t border-gray-700 pt-4 space-y-2">
              <div>
                <button 
                  onClick={() => setIsSaveExpanded(!isSaveExpanded)}
                  className="w-full flex items-center justify-between p-3 hover:bg-gray-700/50 rounded-lg transition-colors text-left"
                >
                  <div className="flex items-center space-x-2">
                    <Download size={16} className="text-gray-400" />
                    <span className="text-sm text-white">Save {currentLayout} as...</span>
                  </div>
                  <ChevronRight size={16} className={`text-gray-500 transform transition-transform ${isSaveExpanded ? 'rotate-90' : ''}`} />
                </button>

                {isSaveExpanded && (
                  <div className="mt-2 ml-8 space-y-1">
                    {currentLayout === 'table' ? (
                      <>
                        <button 
                          onClick={() => {
                            onExportCSV && onExportCSV()
                            setIsSaveExpanded(false)
                          }}
                          className="w-full flex items-center justify-between p-2 hover:bg-gray-700/50 rounded transition-colors text-left"
                        >
                          <span className="text-sm text-gray-300">CSV file (.csv)</span>
                        </button>
                        <button 
                          onClick={() => {
                            onExportXLSX && onExportXLSX()
                            setIsSaveExpanded(false)
                          }}
                          className="w-full flex items-center justify-between p-2 hover:bg-gray-700/50 rounded transition-colors text-left"
                        >
                          <span className="text-sm text-gray-300">Excel file (.xlsx)</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          onClick={() => {
                            onExportChartJPEG && onExportChartJPEG()
                            setIsSaveExpanded(false)
                          }}
                          className="w-full flex items-center justify-between p-2 hover:bg-gray-700/50 rounded transition-colors text-left"
                        >
                          <span className="text-sm text-gray-300">JPEG image (.jpg)</span>
                        </button>
                        <button 
                          onClick={() => {
                            onExportChartPNG && onExportChartPNG()
                            setIsSaveExpanded(false)
                          }}
                          className="w-full flex items-center justify-between p-2 hover:bg-gray-700/50 rounded transition-colors text-left"
                        >
                          <span className="text-sm text-gray-300">PNG image (.png)</span>
                        </button>
                        <button 
                          onClick={() => {
                            onExportChartPDF && onExportChartPDF()
                            setIsSaveExpanded(false)
                          }}
                          className="w-full flex items-center justify-between p-2 hover:bg-gray-700/50 rounded transition-colors text-left"
                        >
                          <span className="text-sm text-gray-300">PDF document (.pdf)</span>
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>

              <button className="w-full flex items-center space-x-2 p-3 hover:bg-gray-700/50 rounded-lg transition-colors text-left">
                <Trash2 size={16} className="text-red-400" />
                <span className="text-sm text-red-400">Delete {currentLayout}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Layout Modal */}
      <LayoutModal
        isOpen={isLayoutModalOpen}
        onClose={() => setIsLayoutModalOpen(false)}
        currentLayout={currentLayout}
        onLayoutChange={onLayoutChange}
        loadLimit={loadLimit}
        setLoadLimit={setLoadLimit}
      />
    </div>
  )
}
