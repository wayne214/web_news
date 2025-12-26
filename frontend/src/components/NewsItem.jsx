import React from 'react';

const NewsItem = ({ article }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <article className="news-item">
      {article.image && (
        <div className="news-image">
          <img src={article.image} alt={article.title} />
        </div>
      )}
      <div className="news-content">
        <h3 className="news-title">
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            {article.title}
          </a>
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