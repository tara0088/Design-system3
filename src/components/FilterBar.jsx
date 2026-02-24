import './FilterBar.css';
import { locations, modes, experiences, sources } from '../data/jobs';

export function FilterBar({ filters, onFilterChange }) {
  const handleChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const handleClear = () => {
    onFilterChange({
      keyword: '',
      location: '',
      mode: '',
      experience: '',
      source: '',
      sort: 'latest'
    });
  };

  const hasActiveFilters = filters.keyword || filters.location || filters.mode || filters.experience || filters.source;

  return (
    <div className="filter-bar">
      <div className="filter-row">
        <div className="filter-group filter-keyword">
          <label htmlFor="keyword">Search</label>
          <div className="search-input-wrapper">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <input
              type="text"
              id="keyword"
              placeholder="Job title or company..."
              value={filters.keyword}
              onChange={(e) => handleChange('keyword', e.target.value)}
            />
          </div>
        </div>

        <div className="filter-group">
          <label htmlFor="location">Location</label>
          <select
            id="location"
            value={filters.location}
            onChange={(e) => handleChange('location', e.target.value)}
          >
            <option value="">All Locations</option>
            {locations.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="mode">Mode</label>
          <select
            id="mode"
            value={filters.mode}
            onChange={(e) => handleChange('mode', e.target.value)}
          >
            <option value="">All Modes</option>
            {modes.map(mode => (
              <option key={mode} value={mode}>{mode}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="experience">Experience</label>
          <select
            id="experience"
            value={filters.experience}
            onChange={(e) => handleChange('experience', e.target.value)}
          >
            <option value="">All Levels</option>
            {experiences.map(exp => (
              <option key={exp} value={exp}>{exp}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="source">Source</label>
          <select
            id="source"
            value={filters.source}
            onChange={(e) => handleChange('source', e.target.value)}
          >
            <option value="">All Sources</option>
            {sources.map(source => (
              <option key={source} value={source}>{source}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort">Sort</label>
          <select
            id="sort"
            value={filters.sort}
            onChange={(e) => handleChange('sort', e.target.value)}
          >
            <option value="latest">Latest First</option>
            <option value="oldest">Oldest First</option>
            <option value="salary-high">Salary: High to Low</option>
            <option value="salary-low">Salary: Low to High</option>
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="filter-actions">
          <button className="btn-clear" onClick={handleClear}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
