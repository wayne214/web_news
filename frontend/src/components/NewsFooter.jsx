import React from 'react';

const NewsFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="news-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>AI News Today</h3>
            <p>Stay updated with the latest in Artificial Intelligence and machine learning.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#categories">Categories</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Categories</h4>
            <ul>
              <li><a href="#technology">Technology</a></li>
              <li><a href="#research">Research</a></li>
              <li><a href="#business">Business</a></li>
              <li><a href="#general">General AI</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} AI News Today. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default NewsFooter;