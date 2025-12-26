const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// GNews API configuration
const GNEWS_API_KEY = process.env.GNEWS_API_KEY || 'your-api-key-here';
const GNEWS_API_URL = 'https://gnews.io/api/v4/search';

// Route to get AI news
app.get('/api/ai-news', async (req, res) => {
  try {
    const { q = 'artificial intelligence', lang = 'en', country = 'us', max = 10 } = req.query;
    
    const params = {
      q: q || 'artificial intelligence',
      lang: lang || 'en',
      country: country || 'us',
      max: Math.min(max, 10), // Limit to 10 articles per request as per free tier
      token: GNEWS_API_KEY
    };

    const response = await axios.get(GNEWS_API_URL, { params });
    
    res.json({
      success: true,
      articles: response.data.articles,
      total: response.data.totalArticles
    });
  } catch (error) {
    console.error('Error fetching news:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch news',
      error: error.message
    });
  }
});

// Route to get news by category
app.get('/api/ai-news/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const { lang = 'en', country = 'us', max = 10 } = req.query;
    
    // Map category to search query
    const categoryQueries = {
      'technology': 'technology OR artificial-intelligence OR machine-learning',
      'research': 'AI-research OR artificial-intelligence-research OR machine-learning-research',
      'business': 'AI-business OR artificial-intelligence-business OR machine-learning-business',
      'general': 'artificial-intelligence OR AI OR machine-learning'
    };
    
    const query = categoryQueries[category] || categoryQueries['general'];
    
    const params = {
      q: query,
      lang: lang || 'en',
      country: country || 'us',
      max: Math.min(max, 10),
      token: GNEWS_API_KEY
    };

    const response = await axios.get(GNEWS_API_URL, { params });
    
    res.json({
      success: true,
      articles: response.data.articles,
      total: response.data.totalArticles,
      category: category
    });
  } catch (error) {
    console.error('Error fetching news by category:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch news by category',
      error: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});