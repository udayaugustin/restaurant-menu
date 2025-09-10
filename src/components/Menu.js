import React, { useState, useEffect, useCallback } from 'react';
import MenuItem from './MenuItem';
import { getMenuItems } from '../services/api';

const Menu = ({ categories }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [apiItems, setApiItems] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [useApiSearch, setUseApiSearch] = useState(false);

  const filters = [
    { value: 'all', label: 'All Items' },
    { value: 'vegetarian', label: '🌱 Vegetarian' },
    { value: 'vegan', label: '🥬 Vegan' },
    { value: 'gluten-free', label: '🌾 Gluten-Free' },
    { value: 'spicy', label: '🌶️ Spicy' },
    { value: 'popular', label: '⭐ Popular' }
  ];

  // Define fetchFilteredItems before useEffect
  const fetchFilteredItems = useCallback(async () => {
    setIsSearching(true);
    try {
      const filters = {
        search: searchTerm || undefined,
        category: selectedCategory !== 'all' ? 
          categories.find(cat => cat.id === selectedCategory)?.name : undefined,
        tags: selectedFilter !== 'all' && selectedFilter !== 'popular' ? 
          [selectedFilter] : undefined
      };

      // Handle popular filter locally since backend might not have this filter
      const items = await getMenuItems(filters);
      
      if (selectedFilter === 'popular') {
        setApiItems(items.filter(item => item.popular));
      } else {
        setApiItems(items);
      }
    } catch (error) {
      console.error('Error fetching filtered items:', error);
      setUseApiSearch(false);
    } finally {
      setIsSearching(false);
    }
  }, [searchTerm, selectedFilter, selectedCategory, categories]);

  // Debounced API search
  useEffect(() => {
    const searchTimer = setTimeout(() => {
      if (searchTerm.length > 2 || selectedFilter !== 'all' || selectedCategory !== 'all') {
        // Use API search for complex filters
        setUseApiSearch(true);
        fetchFilteredItems();
      } else {
        // Use local filtering for simple browsing
        setUseApiSearch(false);
        setApiItems(null);
      }
    }, 300);

    return () => clearTimeout(searchTimer);
  }, [searchTerm, selectedFilter, selectedCategory, fetchFilteredItems]);

  const filterItems = (items) => {
    return items.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFilter = selectedFilter === 'all' ||
                           (selectedFilter === 'popular' && item.popular) ||
                           (item.tags && item.tags.includes(selectedFilter));
      
      return matchesSearch && matchesFilter;
    });
  };

  // If using API search, group items by category
  const getDisplayCategories = () => {
    if (useApiSearch && apiItems) {
      // Group API items by category
      const groupedItems = {};
      apiItems.forEach(item => {
        const category = categories.find(cat => 
          cat.items.some(catItem => catItem.id === item.id)
        );
        if (category) {
          if (!groupedItems[category.id]) {
            groupedItems[category.id] = {
              ...category,
              items: []
            };
          }
          groupedItems[category.id].items.push(item);
        }
      });
      return Object.values(groupedItems);
    }
    
    // Use local filtering
    const filteredCategories = selectedCategory === 'all' 
      ? categories 
      : categories.filter(cat => cat.id === selectedCategory);
    
    return filteredCategories;
  };

  return (
    <div className="menu-container">
      <div className="menu-controls">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search menu items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="category-tabs">
          <button
            className={`category-tab ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Categories
          </button>
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-tab ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.icon} {category.name}
            </button>
          ))}
        </div>

        <div className="filter-buttons">
          {filters.map(filter => (
            <button
              key={filter.value}
              className={`filter-btn ${selectedFilter === filter.value ? 'active' : ''}`}
              onClick={() => setSelectedFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="menu-sections">
        {isSearching && (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#667eea' }}>
            Searching...
          </div>
        )}
        
        {!isSearching && getDisplayCategories().map(category => {
          const filteredItems = useApiSearch ? category.items : filterItems(category.items);
          
          if (filteredItems.length === 0 && (searchTerm || selectedFilter !== 'all')) {
            return null;
          }

          return (
            <section key={category.id} className="menu-category">
              <div className="category-header">
                <h2 className="category-title">
                  <span className="category-icon">{category.icon}</span>
                  {category.name}
                </h2>
                <span className="item-count">{filteredItems.length} items</span>
              </div>
              <div className="menu-items-grid">
                {filteredItems.map(item => (
                  <MenuItem key={item.id} item={item} />
                ))}
              </div>
              {filteredItems.length === 0 && (
                <p className="no-items">No items match your filters</p>
              )}
            </section>
          );
        })}
        
        {!isSearching && useApiSearch && apiItems && apiItems.length === 0 && (
          <p className="no-items" style={{ textAlign: 'center', padding: '2rem' }}>
            No items found matching your search criteria
          </p>
        )}
      </div>
    </div>
  );
};

export default Menu;