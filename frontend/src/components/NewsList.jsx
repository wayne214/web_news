import React, { useEffect, useRef } from 'react';
import NewsItem from './NewsItem';
import Skeleton from './Skeleton';

const NewsList = ({ news, loading, error, onRefresh, loadMore, hasMore, loadingMore }) => {
  const observer = useRef();
  
  const lastNewsElementRef = useRef();
  
  useEffect(() => {
    if (loading || loadingMore) return;
    
    if (observer.current) {
      observer.current.disconnect();
    }
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMore();
      }
    });
    
    if (lastNewsElementRef.current) {
      observer.current.observe(lastNewsElementRef.current);
    }
    
    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [loading, loadingMore, hasMore, loadMore]);
  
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
        {loading ? (
          <div className="news-grid">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} />
            ))}
          </div>
        ) : (
          <>
            {news.length > 0 ? (
              <div className="news-grid">
                {news.map((article, index) => {
                  if (news.length === index + 1) {
                    return (
                      <div ref={lastNewsElementRef} key={index}>
                        <NewsItem article={article} index={index} />
                      </div>
                    );
                  } else {
                    return <NewsItem key={index} article={article} index={index} />;
                  }
                })}
              </div>
            ) : (
              <div className="no-news">
                <p>No news articles found.</p>
              </div>
            )}
            {loadingMore && (
              <div className="loading-more">
                <div className="loading-spinner">Loading more...</div>
              </div>
            )}
            {!hasMore && news.length > 0 && (
              <div className="end-of-list">
                <p>You've reached the end of the list.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default NewsList;