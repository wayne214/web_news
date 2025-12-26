import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import NewsList from './components/NewsList';
import NewsHeader from './components/NewsHeader';
import NewsFilters from './components/NewsFilters';
import NewsFooter from './components/NewsFooter';
import NewsDetail from './components/NewsDetail';

function App() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    searchTerm: '',
    category: 'general',
    dateRange: ''
  });
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  
  useEffect(() => {
    fetchNews();
  }, []);
  
  const fetchNews = async (filterParams = {}, reset = true) => {
    try {
      if (reset) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      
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
        if (reset) {
          setNews(data.articles);
          setPage(1);
          setHasMore(data.articles.length === 10); // Assuming 10 items means there might be more
        } else {
          setNews(prev => [...prev, ...data.articles]);
          setPage(prev => prev + 1);
          setHasMore(data.articles.length === 10);
        }
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to fetch news');
      console.error('Error fetching news:', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };
  
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    fetchNews(newFilters);
  };
  
  const handleRefresh = () => {
    fetchNews(filters);
  };
  
  const loadMore = () => {
    if (!loadingMore && hasMore) {
      fetchNews(filters, false);
    }
  };
  
  return (
    <div className="App">
      <NewsHeader />
      <main>
        <Routes>
          <Route 
            path="/" 
            element={
              <>
                <div className="container">
                  <NewsFilters onFilterChange={handleFilterChange} initialFilters={filters} />
                </div>
                <NewsList 
                  news={news} 
                  loading={loading} 
                  error={error} 
                  onRefresh={handleRefresh} 
                  loadMore={loadMore}
                  hasMore={hasMore}
                  loadingMore={loadingMore}
                />
              </>
            } 
          />
          <Route path="/news/:id" element={<NewsDetail />} />
        </Routes>
      </main>
      <NewsFooter />
    </div>
  );
}

export default App
