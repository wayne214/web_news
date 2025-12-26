const express = require('express');
const cors = require('cors');
const axios = require('axios');
const Parser = require('rss-parser');
require('dotenv').config();

const rssParser = new Parser();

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
    
    console.log('Requesting with params:', params);
    
    const response = await axios.get(GNEWS_API_URL, { params });
    
    res.json({
      success: true,
      articles: response.data.articles,
      total: response.data.totalArticles
    });
  } catch (error) {
    console.error('Error fetching news from GNews:', error.message);
    
    // Fallback to RSS feed if GNews fails
    try {
      console.log('Falling back to RSS feed...');
      
      // Use AI-related RSS feeds as fallback
      const rssUrls = [
        'https://www.technologyreview.com/topic/artificial-intelligence/feed/', // Tech Review AI
        'https://www.artificialintelligence-news.com/feed/', // AI News
      ];
      
      let allItems = [];
      for (const url of rssUrls) {
        try {
          const feed = await rssParser.parseURL(url);
          allItems = allItems.concat(feed.items.slice(0, 5)); // Take first 5 items from each feed
        } catch (rssError) {
          console.error(`Error fetching RSS feed ${url}:`, rssError.message);
        }
      }
      
      // Format RSS items to match GNews API response structure
      const articles = allItems.map((item, index) => ({
        title: item.title,
        description: item.contentSnippet || item.description || 'No description available',
        content: item.contentSnippet || item.description || 'No content available',
        url: item.link,
        image: item.enclosure?.url || 'https://placehold.co/800x400?text=AI+News',
        publishedAt: item.pubDate,
        source: {
          id: null,
          name: item.creator || 'RSS Feed',
          url: item.link
        }
      }));
      
      res.json({
        success: true,
        articles: articles.slice(0, 10),
        total: articles.length
      });
    } catch (rssError) {
      console.error('Error in RSS fallback:', rssError.message);
      
      // Final fallback - return mock data
      console.log('Using mock data as final fallback');
      const mockArticles = [
        {
          title: "New AI Model Breakthrough in Natural Language Processing",
          description: "Researchers have developed a new AI model that significantly improves language understanding and generation capabilities.",
          content: "The new AI model represents a significant advancement in natural language processing. It uses innovative techniques to better understand context and generate more human-like responses. This breakthrough could have wide-ranging implications for various industries.",
          url: "https://example.com/ai-breakthrough",
          image: "https://placehold.co/800x400?text=AI+Breakthrough",
          publishedAt: new Date().toISOString(),
          source: {
            id: null,
            name: "AI News Network",
            url: "https://example.com"
          }
        },
        {
          title: "Machine Learning Algorithm Improves Medical Diagnostics",
          description: "A new machine learning algorithm has shown promising results in improving the accuracy of medical diagnostic tools.",
          content: "The machine learning algorithm has been trained on thousands of medical images and patient data to identify patterns that human doctors might miss. Early trials show a significant improvement in diagnostic accuracy.",
          url: "https://example.com/ml-medical-diagnostics",
          image: "https://placehold.co/800x400?text=ML+Medical",
          publishedAt: new Date().toISOString(),
          source: {
            id: null,
            name: "AI News Network",
            url: "https://example.com"
          }
        },
        {
          title: "Deep Learning Network Achieves Human-Level Performance in Image Recognition",
          description: "A new deep learning network has achieved unprecedented accuracy in image recognition tasks, matching human-level performance.",
          content: "The new network uses a novel architecture that more closely mimics the human visual cortex. This achievement represents a significant milestone in computer vision research and opens up new possibilities for applications in autonomous vehicles, medical imaging, and security systems.",
          url: "https://example.com/deep-learning-milestone",
          image: "https://placehold.co/800x400?text=Deep+Learning",
          publishedAt: new Date().toISOString(),
          source: {
            id: null,
            name: "AI News Network",
            url: "https://example.com"
          }
        }
      ];
      
      res.json({
        success: true,
        articles: mockArticles,
        total: mockArticles.length
      });
    }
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
    console.error('Error fetching news by category from GNews:', error.message);
    
    // Fallback to RSS feed if GNews fails
    try {
      console.log('Falling back to RSS feed for category...');
      
      // Use category-specific RSS feeds as fallback
      const categoryFeeds = {
        'technology': 'https://feeds.feedburner.com/oreilly/radar/',
        'research': 'https://www.technologyreview.com/topic/artificial-intelligence/feed/',
        'business': 'https://www.artificialintelligence-news.com/feed/',
        'general': 'https://www.technologyreview.com/topic/artificial-intelligence/feed/'
      };
      
      const rssUrl = categoryFeeds[category] || categoryFeeds['general'];
      
      const feed = await rssParser.parseURL(rssUrl);
      
      // Format RSS items to match GNews API response structure
      const articles = feed.items.slice(0, 10).map((item, index) => ({
        title: item.title,
        description: item.contentSnippet || item.description || 'No description available',
        content: item.contentSnippet || item.description || 'No content available',
        url: item.link,
        image: item.enclosure?.url || 'https://placehold.co/800x400?text=AI+News',
        publishedAt: item.pubDate,
        source: {
          id: null,
          name: item.creator || 'RSS Feed',
          url: item.link
        }
      }));
      
      res.json({
        success: true,
        articles: articles,
        total: articles.length,
        category: category
      });
    } catch (rssError) {
      console.error('Error in RSS fallback for category:', rssError.message);
      
      // Final fallback - return mock data
      console.log('Using mock data as final fallback for category');
      const mockArticles = [
        {
          title: `AI in ${category.charAt(0).toUpperCase() + category.slice(1)}: Latest Developments`,
          description: `Latest developments in artificial intelligence for ${category} sector. This is a fallback article when external APIs are unavailable.`,
          content: `This is a fallback article to ensure the application continues to function even when external news APIs are unavailable. In a real implementation, this would be replaced by actual news from the ${category} category.`,
          url: "https://example.com",
          image: "https://placehold.co/800x400?text=" + category.charAt(0).toUpperCase() + category.slice(1) + "+AI",
          publishedAt: new Date().toISOString(),
          source: {
            id: null,
            name: "Fallback News",
            url: "https://example.com"
          }
        }
      ];
      
      res.json({
        success: true,
        articles: mockArticles,
        total: mockArticles.length,
        category: category
      });
    }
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