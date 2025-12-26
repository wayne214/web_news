import React, { useState, useEffect } from 'react';

const NewsFilters = ({ onFilterChange, initialFilters = {} }) => {
  const [searchTerm, setSearchTerm] = useState(initialFilters.searchTerm || '');
  const [category, setCategory] = useState(initialFilters.category || 'general');
  const [dateRange, setDateRange] = useState(initialFilters.dateRange || '');
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const categories = [
    { value: 'general', label: 'General AI' },
    { value: 'technology', label: 'Technology' },
    { value: 'research', label: 'Research' },
    { value: 'business', label: 'Business' },
    { value: 'machine-learning', label: 'Machine Learning' },
    { value: 'nlp', label: 'Natural Language Processing' },
    { value: 'computer-vision', label: 'Computer Vision' },
    { value: 'robotics', label: 'Robotics' }
  ];
  
  // Popular search suggestions
  const popularSuggestions = [
    'AI breakthrough',
    'machine learning',
    'neural networks',
    'deep learning',
    'natural language processing',
    'computer vision',
    'robotics',
    'AI ethics',
    'AI research',
    'AI applications'
  ];

  // Filter suggestions based on input
  useEffect(() => {
    if (searchTerm.trim()) {
      const filtered = popularSuggestions.filter(suggestion =>
        suggestion.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 5);
      setSearchSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSearchSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchTerm]);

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
  
  const handleSuggestionClick = (suggestion) => {
    setSearchTerm(suggestion);
    setShowSuggestions(false);
    onFilterChange({ searchTerm: suggestion, category, dateRange });
  };

  return (
    <div className="news-filters">
      <form onSubmit={handleSearch} className="filters-form">
        <div className="filter-group">
          <label>Search</label>
          <div className="search-container">
            <input
              type="text"
              placeholder="Search news..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => searchTerm && setShowSuggestions(true)}
              className="search-input"
            />
            {showSuggestions && searchSuggestions.length > 0 && (
              <div className="search-suggestions">
                {searchSuggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className="suggestion-item"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    {suggestion}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <div className="filter-group">
          <label>Category</label>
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
          <label>Date</label>
          <input
            type="date"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="date-input"
          />
        </div>
        
        <div className="filter-buttons">
          <button type="submit" className="filter-btn">Apply Filters</button>
          <button type="button" onClick={handleClear} className="clear-btn">Clear</button>
        </div>
      </form>
    </div>
  );
};

export default NewsFilters;