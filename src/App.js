import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Menu from './components/Menu';
import { getCompleteMenu } from './services/api';
import menuDataFallback from './data/menuData';
import './App.css';

function App() {
  const [menuData, setMenuData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        setLoading(true);
        const data = await getCompleteMenu();
        if (data) {
          setMenuData(data);
        } else {
          // Fallback to static data if API returns unexpected format
          console.warn('Using fallback menu data');
          setMenuData(menuDataFallback);
        }
      } catch (err) {
        console.error('Failed to fetch menu data:', err);
        setError('Failed to load menu. Using default menu.');
        // Use fallback data when API fails
        setMenuData(menuDataFallback);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  if (loading) {
    return (
      <div className="App">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh',
          fontSize: '1.5rem',
          color: '#667eea'
        }}>
          Loading menu...
        </div>
      </div>
    );
  }

  if (!menuData) {
    return (
      <div className="App">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh',
          fontSize: '1.5rem',
          color: '#ff4444'
        }}>
          Failed to load menu. Please refresh the page.
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      {error && (
        <div style={{
          background: '#fff3cd',
          color: '#856404',
          padding: '10px',
          textAlign: 'center',
          borderBottom: '1px solid #ffc107'
        }}>
          {error}
        </div>
      )}
      <Header restaurant={menuData.restaurant} />
      <Menu categories={menuData.categories} />
      <footer className="footer">
        <p>&copy; 2024 {menuData.restaurant.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
