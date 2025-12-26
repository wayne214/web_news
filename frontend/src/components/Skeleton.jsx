import React from 'react';

const Skeleton = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image"></div>
      <div className="skeleton-content">
        <div className="skeleton-title"></div>
        <div className="skeleton-description"></div>
        <div className="skeleton-description short"></div>
        <div className="skeleton-meta">
          <div className="skeleton-source"></div>
          <div className="skeleton-date"></div>
        </div>
      </div>
    </div>
  );
};

export default Skeleton;