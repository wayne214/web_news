import React from 'react';
import ThemeToggle from './ThemeToggle';

const NewsHeader = () => {
  return (
    <header className="news-header">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1>AI News Today</h1>
            <p>Stay updated with the latest in Artificial Intelligence</p>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default NewsHeader;