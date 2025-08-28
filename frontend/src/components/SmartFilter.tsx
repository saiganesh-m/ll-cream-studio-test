import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpring, animated } from 'react-spring';
import { useDebounce } from 'use-debounce';
import { Search, Filter, X, ChevronDown, Grid, List, SlidersHorizontal } from 'lucide-react';

export interface FilterOptions {
  roomType: string[];
  stylePreference: string[];
  budgetRange: [number, number];
  projectSize: 'small' | 'medium' | 'large' | 'all';
  completionTime: string;
  searchQuery: string;
}

interface SmartFilterProps {
  onFilterChange: (filters: FilterOptions) => void;
  availableRoomTypes: string[];
  availableStyles: string[];
  className?: string;
}

const SmartFilter: React.FC<SmartFilterProps> = ({
  onFilterChange,
  availableRoomTypes,
  availableStyles,
  className = ''
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState<FilterOptions>({
    roomType: [],
    stylePreference: [],
    budgetRange: [5000, 100000],
    projectSize: 'all',
    completionTime: 'flexible',
    searchQuery: ''
  });

  const [debouncedSearchQuery] = useDebounce(filters.searchQuery, 300);
  const [activeFiltersCount, setActiveFiltersCount] = useState(0);

  // Animation for filter panel
  const panelAnimation = useSpring({
    height: isExpanded ? 'auto' : '0px',
    opacity: isExpanded ? 1 : 0,
    config: { tension: 300, friction: 30 }
  });

  // Count active filters
  useEffect(() => {
    const count = 
      filters.roomType.length +
      filters.stylePreference.length +
      (filters.projectSize !== 'all' ? 1 : 0) +
      (filters.completionTime !== 'flexible' ? 1 : 0) +
      (filters.budgetRange[0] !== 5000 || filters.budgetRange[1] !== 100000 ? 1 : 0) +
      (debouncedSearchQuery.length > 0 ? 1 : 0);
    
    setActiveFiltersCount(count);
  }, [filters, debouncedSearchQuery]);

  // Update filters with debounced search
  useEffect(() => {
    const updatedFilters = { ...filters, searchQuery: debouncedSearchQuery };
    onFilterChange(updatedFilters);
  }, [filters, debouncedSearchQuery, onFilterChange]);

  const updateFilter = <K extends keyof FilterOptions>(
    key: K,
    value: FilterOptions[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleArrayFilter = (key: 'roomType' | 'stylePreference', value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter(item => item !== value)
        : [...prev[key], value]
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      roomType: [],
      stylePreference: [],
      budgetRange: [5000, 100000],
      projectSize: 'all',
      completionTime: 'flexible',
      searchQuery: ''
    });
  };

  const formatBudget = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className={`bg-white/95 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-lg ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search designs..."
                value={filters.searchQuery}
                onChange={(e) => updateFilter('searchQuery', e.target.value)}
                className="pl-10 pr-4 py-2 w-64 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Filter Toggle */}
            <motion.button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <SlidersHorizontal size={18} />
              <span className="font-medium">Filters</span>
              {activeFiltersCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="bg-black text-white text-xs px-2 py-1 rounded-full"
                >
                  {activeFiltersCount}
                </motion.span>
              )}
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={16} />
              </motion.div>
            </motion.button>
          </div>

          <div className="flex items-center space-x-2">
            {/* View Mode Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              {[
                { mode: 'grid' as const, icon: Grid },
                { mode: 'list' as const, icon: List }
              ].map(({ mode, icon: Icon }) => (
                <motion.button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`p-2 rounded-md transition-all duration-200 ${
                    viewMode === mode
                      ? 'bg-white shadow-sm text-black'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={16} />
                </motion.button>
              ))}
            </div>

            {/* Clear Filters */}
            {activeFiltersCount > 0 && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={clearAllFilters}
                className="flex items-center space-x-1 px-3 py-2 text-sm text-gray-600 hover:text-red-600 transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <X size={14} />
                <span>Clear</span>
              </motion.button>
            )}
          </div>
        </div>
      </div>

      {/* Expanded Filters */}
      <AnimatePresence>
        {isExpanded && (
          <animated.div style={panelAnimation} className="overflow-hidden">
            <div className="p-6 space-y-6">
              {/* Room Types */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Room Type</h3>
                <div className="flex flex-wrap gap-2">
                  {availableRoomTypes.map((type) => (
                    <motion.button
                      key={type}
                      onClick={() => toggleArrayFilter('roomType', type)}
                      className={`px-4 py-2 text-sm rounded-full border transition-all duration-200 ${
                        filters.roomType.includes(type)
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      layout
                    >
                      {type}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Style Preferences */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Style</h3>
                <div className="flex flex-wrap gap-2">
                  {availableStyles.map((style) => (
                    <motion.button
                      key={style}
                      onClick={() => toggleArrayFilter('stylePreference', style)}
                      className={`px-4 py-2 text-sm rounded-full border transition-all duration-200 ${
                        filters.stylePreference.includes(style)
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      layout
                    >
                      {style}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Enhanced Budget Range */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-4">Budget Range</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between text-sm font-medium text-gray-700">
                    <span className="px-3 py-2 bg-gray-100 rounded-lg">{formatBudget(filters.budgetRange[0])}</span>
                    <span className="text-gray-400">to</span>
                    <span className="px-3 py-2 bg-gray-100 rounded-lg">{formatBudget(filters.budgetRange[1])}</span>
                  </div>
                  
                  <div className="relative px-2">
                    {/* Track */}
                    <div className="h-2 bg-gray-200 rounded-full relative">
                      <div 
                        className="absolute h-2 bg-black rounded-full"
                        style={{
                          left: `${((filters.budgetRange[0] - 5000) / (100000 - 5000)) * 100}%`,
                          width: `${((filters.budgetRange[1] - filters.budgetRange[0]) / (100000 - 5000)) * 100}%`
                        }}
                      />
                    </div>
                    
                    {/* Min Range Input */}
                    <input
                      type="range"
                      min="5000"
                      max="100000"
                      step="5000"
                      value={filters.budgetRange[0]}
                      onChange={(e) => {
                        const value = parseInt(e.target.value);
                        if (value < filters.budgetRange[1]) {
                          updateFilter('budgetRange', [value, filters.budgetRange[1]]);
                        }
                      }}
                      className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer slider-thumb"
                      style={{ top: '0px' }}
                    />
                    
                    {/* Max Range Input */}
                    <input
                      type="range"
                      min="5000"
                      max="100000"
                      step="5000"
                      value={filters.budgetRange[1]}
                      onChange={(e) => {
                        const value = parseInt(e.target.value);
                        if (value > filters.budgetRange[0]) {
                          updateFilter('budgetRange', [filters.budgetRange[0], value]);
                        }
                      }}
                      className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer slider-thumb"
                      style={{ top: '0px' }}
                    />
                  </div>
                  
                  {/* Quick Budget Options */}
                  <div className="flex flex-wrap gap-2">
                    {[
                      [5000, 25000],
                      [25000, 50000],
                      [50000, 75000],
                      [75000, 100000]
                    ].map(([min, max]) => (
                      <motion.button
                        key={`${min}-${max}`}
                        onClick={() => updateFilter('budgetRange', [min, max])}
                        className={`px-3 py-1 text-xs rounded-full border transition-all duration-200 ${
                          filters.budgetRange[0] === min && filters.budgetRange[1] === max
                            ? 'bg-black text-white border-black'
                            : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {formatBudget(min)} - {formatBudget(max)}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project Size & Timeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Project Size</h3>
                  <select
                    value={filters.projectSize}
                    onChange={(e) => updateFilter('projectSize', e.target.value as FilterOptions['projectSize'])}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/20"
                  >
                    <option value="all">All Sizes</option>
                    <option value="small">Small (1-2 rooms)</option>
                    <option value="medium">Medium (3-5 rooms)</option>
                    <option value="large">Large (6+ rooms)</option>
                  </select>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Timeline</h3>
                  <select
                    value={filters.completionTime}
                    onChange={(e) => updateFilter('completionTime', e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/20"
                  >
                    <option value="flexible">Flexible</option>
                    <option value="1-2 months">1-2 months</option>
                    <option value="3-4 months">3-4 months</option>
                    <option value="6+ months">6+ months</option>
                  </select>
                </div>
              </div>
            </div>
          </animated.div>
        )}
      </AnimatePresence>

      {/* Active Filters Summary */}
      {activeFiltersCount > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="px-6 py-3 bg-gray-50 border-t border-gray-100"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">
              {activeFiltersCount} filter{activeFiltersCount !== 1 ? 's' : ''} active
            </span>
            <button
              onClick={clearAllFilters}
              className="text-sm text-red-600 hover:text-red-700 transition-colors duration-200"
            >
              Clear all
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default SmartFilter;

// Add custom styles for range slider
const styles = `
  .slider-thumb::-webkit-slider-thumb {
    appearance: none;
    height: 20px;
    width: 20px;
    border-radius: 50%;
    background: #000;
    cursor: pointer;
    border: 2px solid #fff;
    box-shadow: 0 2px 6px rgba(0,0,0,0.2);
    transition: all 0.2s ease;
  }
  
  .slider-thumb::-webkit-slider-thumb:hover {
    transform: scale(1.1);
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  }
  
  .slider-thumb::-moz-range-thumb {
    height: 20px;
    width: 20px;
    border-radius: 50%;
    background: #000;
    cursor: pointer;
    border: 2px solid #fff;
    box-shadow: 0 2px 6px rgba(0,0,0,0.2);
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}