import React from 'react';
import { Link } from 'react-router-dom';

const NewsItem = ({ article, index }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Generate a unique ID for the article
  const articleId = index !== undefined ? index.toString() : article.title?.toLowerCase().replace(/[^a-zA-Z0-9]/g, '-') || 'unknown';

  return (
    <article className="news-item">
      {article.image && (
        <div className="news-image">
          <img src={article.image} alt={article.title} />
        </div>
      )}
      <div className="news-content">
        <h3 className="news-title">
          <Link to={`/news/${articleId}`} className="news-link">
            {article.title}
          </Link>
        </h3>
        <p className="news-description">{article.description}</p>
        <div className="news-meta">
          <span className="news-source">{article.source.name}</span>
          <span className="news-date">{formatDate(article.publishedAt)}</span>
        </div>
      </div>
    </article>
  );
};

export default NewsItem;