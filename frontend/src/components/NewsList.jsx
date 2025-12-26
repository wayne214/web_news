import React from 'react';
import NewsItem from './NewsItem';

const NewsList = ({ news, loading, error, onRefresh }) => {
  if (loading) {
    return (
      <div className="news-list loading">
        <div className="container">
          <div className="loading-spinner">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="news-list error">
        <div className="container">
          <div className="error-message">
            <h2>Error loading news</h2>
            <p>{error}</p>
            <button onClick={onRefresh} className="refresh-btn">Try Again</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="news-list">
      <div className="container">
        <div className="news-controls">
          <button onClick={onRefresh} className="refresh-btn">Refresh News</button>
        </div>
        {news.length > 0 ? (
          <div className="news-grid">
            {news.map((article, index) => (
              <NewsItem key={index} article={article} />
            ))}
          </div>
        ) : (
          <div className="no-news">
            <p>No news articles found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsList;