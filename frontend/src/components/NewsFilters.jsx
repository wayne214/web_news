import React, { useState } from 'react';

const NewsFilters = ({ onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('general');
  const [dateRange, setDateRange] = useState('');

  const categories = [
    { value: 'general', label: 'General AI' },
    { value: 'technology', label: 'Technology' },
    { value: 'research', label: 'Research' },
    { value: 'business', label: 'Business' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    onFilterChange({ searchTerm, category, dateRange });
  };

  const handleClear = () => {
    setSearchTerm('');
    setCategory('general');
    setDateRange('');
    onFilterChange({ searchTerm: '', category: 'general', dateRange: '' });
  };

  return (
    <div className="news-filters">
      <form onSubmit={handleSearch} className="filters-form">
        <div className="filter-group">
          <input
            type="text"
            placeholder="Search news..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-group">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="category-select"
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
        
        <div className="filter-group">
          <input
            type="date"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="date-input"
          />
        </div>
        
        <div className="filter-buttons">
          <button type="submit" className="filter-btn">Apply</button>
          <button type="button" onClick={handleClear} className="clear-btn">Clear</button>
        </div>
      </form>
    </div>
  );
};

export default NewsFilters;