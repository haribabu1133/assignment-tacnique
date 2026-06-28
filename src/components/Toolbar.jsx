import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  UserPlus, 
  LayoutGrid, 
  Table as TableIcon,
  X,
  ArrowUpDown,
  Check
} from 'lucide-react';
import { DEPARTMENTS } from '../services/api';
import '../styles/toolbar.css';

export const Toolbar = ({
  searchQuery,
  onSearchChange,
  filters,
  onFilterChange,
  sortState,
  onSortChange,
  onAddClick,
  viewMode,
  onViewModeChange
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const popoverRef = useRef(null);

  // Count active filters
  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  // Toggle filter popup
  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);

  // Close filter popover on clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setIsFilterOpen(false);
      }
    };
    if (isFilterOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isFilterOpen]);

  const handleInputChange = (field, value) => {
    onFilterChange({
      ...filters,
      [field]: value
    });
  };

  const handleClearFilters = () => {
    onFilterChange({
      firstName: '',
      lastName: '',
      email: '',
      department: ''
    });
  };

  const sortOptions = [
    { label: 'Sort by ID', key: 'id' },
    { label: 'Sort by First Name', key: 'firstName' },
    { label: 'Sort by Last Name', key: 'lastName' },
    { label: 'Sort by Email', key: 'email' },
    { label: 'Sort by Department', key: 'department' }
  ];

  return (
    <div className="toolbar-container">
      {/* Search & Filters block */}
      <div className="toolbar-search-wrapper">
        <div className="search-input-container glassmorphism">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            placeholder="Search users by name, email, department..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
            aria-label="Search users"
          />
          {searchQuery && (
            <button 
              className="clear-search-btn" 
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Filter Popup Trigger & Popover */}
        <div className="filter-popover-wrapper" ref={popoverRef}>
          <button 
            className={`toolbar-btn glassmorphism filter-btn ${activeFiltersCount > 0 ? 'active' : ''}`}
            onClick={toggleFilter}
            aria-expanded={isFilterOpen}
            aria-haspopup="true"
          >
            <Filter size={18} />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="filter-badge">{activeFiltersCount}</span>
            )}
          </button>

          {isFilterOpen && (
            <div className="filter-popup glassmorphism" role="dialog" aria-label="Filter options">
              <div className="filter-popup-header">
                <h3>Filter Users</h3>
                {activeFiltersCount > 0 && (
                  <button className="clear-all-btn" onClick={handleClearFilters}>
                    Clear All
                  </button>
                )}
              </div>

              <div className="filter-popup-body">
                <div className="filter-field">
                  <label htmlFor="filter-firstname">First Name</label>
                  <input
                    id="filter-firstname"
                    type="text"
                    value={filters.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    placeholder="e.g. Leanne"
                    className="filter-input"
                  />
                </div>

                <div className="filter-field">
                  <label htmlFor="filter-lastname">Last Name</label>
                  <input
                    id="filter-lastname"
                    type="text"
                    value={filters.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    placeholder="e.g. Graham"
                    className="filter-input"
                  />
                </div>

                <div className="filter-field">
                  <label htmlFor="filter-email">Email</label>
                  <input
                    id="filter-email"
                    type="text"
                    value={filters.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="e.g. Sincere@april.biz"
                    className="filter-input"
                  />
                </div>

                <div className="filter-field">
                  <label htmlFor="filter-dept">Department</label>
                  <select
                    id="filter-dept"
                    value={filters.department}
                    onChange={(e) => handleInputChange('department', e.target.value)}
                    className="filter-select"
                  >
                    <option value="">All Departments</option>
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sort, View Toggle, Add button block */}
      <div className="toolbar-actions-wrapper">
        {/* Sort Select for small screens/card mode */}
        <div className="sort-selector-wrapper">
          <select
            value={`${sortState.key}-${sortState.direction}`}
            onChange={(e) => {
              const [key, dir] = e.target.value.split('-');
              onSortChange(key, dir);
            }}
            className="toolbar-select glassmorphism"
            aria-label="Sort users"
          >
            {sortOptions.map((opt) => (
              <React.Fragment key={opt.key}>
                <option value={`${opt.key}-asc`}>{opt.label} (A-Z)</option>
                <option value={`${opt.key}-desc`}>{opt.label} (Z-A)</option>
              </React.Fragment>
            ))}
          </select>
          <ArrowUpDown className="select-arrow-icon" size={14} />
        </div>

        {/* View Mode Toggle */}
        <div className="view-toggle-group glassmorphism">
          <button
            className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => onViewModeChange('table')}
            aria-label="Table view"
          >
            <TableIcon size={16} />
          </button>
          <button
            className={`view-toggle-btn ${viewMode === 'card' ? 'active' : ''}`}
            onClick={() => onViewModeChange('card')}
            aria-label="Card view"
          >
            <LayoutGrid size={16} />
          </button>
        </div>

        {/* Add User Button */}
        <button 
          className="add-user-btn" 
          onClick={onAddClick}
          aria-label="Add new user"
        >
          <UserPlus size={18} />
          <span>Add User</span>
        </button>
      </div>
    </div>
  );
};
