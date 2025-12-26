import { useState, useEffect } from 'react';
import './App.css';
import NewsList from './components/NewsList';
import NewsHeader from './components/NewsHeader';
import NewsFilters from './components/NewsFilters';
import NewsFooter from './components/NewsFooter';

function App() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    searchTerm: '',
    category: 'general',
    dateRange: ''
  });
  
  useEffect(() => {
    fetchNews();
  }, []);
  
  const fetchNews = async (filterParams = {}) => {
    try {
      setLoading(true);
      
      // Build query string based on filters
      const params = new URLSearchParams();
      
      if (filterParams.searchTerm) {
        params.append('q', filterParams.searchTerm);
      } else {
        params.append('q', 'artificial intelligence');
      }
      
      params.append('lang', 'en');
      params.append('max', '10');
      
      let apiUrl = '/api/ai-news';
      
      // If category is specified and not 'general', use category endpoint
      if (filterParams.category && filterParams.category !== 'general') {
        apiUrl = `/api/ai-news/category/${filterParams.category}`;
      }
      
      const response = await fetch(`${apiUrl}?${params}`);
      const data = await response.json();
      
      if (data.success) {
        setNews(data.articles);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to fetch news');
      console.error('Error fetching news:', err);
    } finally {
      setLoading(false);
    }
  };
  
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    fetchNews(newFilters);
  };
  
  const handleRefresh = () => {
    fetchNews(filters);
  };
  
  return (
    <div className="App">
      <NewsHeader />
      <main>
        <div className="container">
          <NewsFilters onFilterChange={handleFilterChange} />
        </div>
        <NewsList 
          news={news} 
          loading={loading} 
          error={error} 
          onRefresh={handleRefresh} 
        />
      </main>
      <NewsFooter />
    </div>
  );
}

export default App
