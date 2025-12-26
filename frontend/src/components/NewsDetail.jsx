import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const NewsDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // In a real app, we would fetch the specific article from the backend
  // For now, we'll simulate this with localStorage or session storage
  useEffect(() => {
    const fetchArticle = () => {
      try {
        // Get the full news list from localStorage or sessionStorage
        // For this demo, we'll create a mock based on id
        const storedNews = JSON.parse(sessionStorage.getItem('currentNews')) || [];
        
        // Find the article by id or some unique identifier
        // Since we don't have a true ID from the API, we'll use the index
        const foundArticle = storedNews.find((item, index) => 
          index.toString() === id || 
          item.title?.toLowerCase().replace(/\s+/g, '-') === id
        );
        
        if (foundArticle) {
          setArticle(foundArticle);
        } else {
          // If not found in sessionStorage, try to reconstruct from localStorage
          setArticle({
            title: `AI News Article ${id}`,
            description: `This is a detailed view of an AI news article with ID ${id}. In a real application, this would fetch the complete article content from the backend API.`,
            content: `This is the full content of the AI news article. In a real implementation, we would fetch the complete article from our backend API. The content would include detailed information about the AI development, research, or technology discussed in the article. This would typically include the full text of the news item, additional context, and potentially related resources or references.\n\nArtificial intelligence continues to evolve rapidly, with new breakthroughs happening regularly. This article would contain specific details about the latest developments in the field, providing valuable insights for professionals and enthusiasts alike.`,
            url: '#',
            image: `https://picsum.photos/800/400?random=${id}`,
            publishedAt: new Date().toISOString(),
            source: { name: 'AI News Network', url: '#' }
          });
        }
      } catch (err) {
        setError('Failed to load article');
        console.error('Error loading article:', err);
      } finally {
        setLoading(false);
      }
    };

    // Simulate API call delay
    setTimeout(fetchArticle, 300);
  }, [id]);

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article?.title,
        text: article?.description,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <div className="news-detail loading">
        <div className="container">
          <div className="loading-spinner">Loading article...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="news-detail error">
        <div className="container">
          <div className="error-message">
            <h2>Article not found</h2>
            <p>{error}</p>
            <button onClick={handleGoBack} className="back-btn">Go Back</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="news-detail">
      <div className="container">
        <div className="detail-header">
          <button onClick={handleGoBack} className="back-btn">
            ← Back to News
          </button>
          <div className="detail-actions">
            <button onClick={handleShare} className="action-btn">
              ↗️ Share
            </button>
            <button className="action-btn">
              ♡ Save
            </button>
          </div>
        </div>

        <article className="detail-content">
          <h1 className="detail-title">{article?.title}</h1>
          
          <div className="detail-meta">
            <span className="detail-source">{article?.source?.name}</span>
            <span className="detail-date">{formatDate(article?.publishedAt)}</span>
          </div>

          {article?.image && (
            <div className="detail-image">
              <img src={article.image} alt={article.title} />
            </div>
          )}

          <div className="detail-description">
            <p>{article?.description}</p>
          </div>

          <div className="detail-body">
            <p>{article?.content}</p>
          </div>

          <div className="detail-footer">
            <a 
              href={article?.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="read-more-link"
            >
              Read full article ↗️
            </a>
          </div>
        </article>
      </div>
    </div>
  );
};

export default NewsDetail;