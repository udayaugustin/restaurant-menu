const API_BASE_URL = 'http://localhost:5000';

const handleResponse = async (response) => {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return data;
};

export const getCompleteMenu = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/menu`);
    const data = await handleResponse(response);
    
    // Transform the data to match our frontend structure
    if (data.success && data.data) {
      // The API returns categories array directly in data.data
      const categories = Array.isArray(data.data) ? data.data : data.data.categories || [];
      
      const transformedData = {
        restaurant: {
          name: "Village Food Restaurant",
          tagline: "Fresh • Local • Delicious",
          hours: "Mon-Sun: 7:00 AM - 11:00 PM",
          phone: "+91 44 2234 5678",
          address: "Anna Nagar, Chennai, Tamil Nadu 600040"
        },
        categories: categories.map(category => ({
          id: category.name.toLowerCase().replace(/\s+/g, '-'),
          name: category.name,
          icon: category.icon || getDefaultIcon(category.name),
          items: (category.items || []).map(item => ({
            id: item.id.toString(),
            name: item.name,
            description: item.description,
            price: item.price,
            tags: item.tags || [],
            popular: item.is_popular || false
          }))
        }))
      };
      return transformedData;
    }
    
    // Fallback if data structure is different
    return null;
  } catch (error) {
    console.error('Error fetching menu:', error);
    throw error;
  }
};

export const getCategories = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/categories`);
    const data = await handleResponse(response);
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
};

export const getMenuItems = async (filters = {}) => {
  try {
    const queryParams = new URLSearchParams();
    
    if (filters.search) {
      queryParams.append('search', filters.search);
    }
    if (filters.category && filters.category !== 'all') {
      queryParams.append('category', filters.category);
    }
    if (filters.tags && filters.tags.length > 0) {
      queryParams.append('tags', filters.tags.join(','));
    }
    if (filters.sort) {
      queryParams.append('sort', filters.sort);
    }
    
    const url = `${API_BASE_URL}/api/menu-items${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
    const response = await fetch(url);
    const data = await handleResponse(response);
    
    if (data.success && data.data) {
      // Transform menu items to match frontend structure
      return data.data.map(item => ({
        id: item.id.toString(),
        name: item.name,
        description: item.description,
        price: item.price,
        tags: item.tags || [],
        popular: item.is_popular || false,
        categoryId: item.category_id,
        categoryName: item.category_name
      }));
    }
    
    return [];
  } catch (error) {
    console.error('Error fetching menu items:', error);
    return [];
  }
};

export const getTags = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/tags`);
    const data = await handleResponse(response);
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching tags:', error);
    return [];
  }
};

// Helper function to get default icons for categories
const getDefaultIcon = (categoryName) => {
  const icons = {
    'Starters': '🥘',
    'Appetizers': '🥗',
    'Main Courses': '🍽️',
    'Main Course': '🍽️',
    'Desserts': '🍰',
    'Beverages': '☕',
    'Soups': '🍲',
    'Salads': '🥗',
    'Breads': '🍞'
  };
  return icons[categoryName] || '🍴';
};