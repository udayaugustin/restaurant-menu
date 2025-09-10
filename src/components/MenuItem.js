import React from 'react';

const MenuItem = ({ item }) => {
  const getTagColor = (tag) => {
    const tagColors = {
      'vegetarian': 'tag-vegetarian',
      'vegan': 'tag-vegan',
      'gluten-free': 'tag-gluten-free',
      'gluten-free-option': 'tag-gluten-free',
      'spicy': 'tag-spicy',
      'seafood': 'tag-seafood',
      'healthy': 'tag-healthy'
    };
    return tagColors[tag] || 'tag-default';
  };

  return (
    <div className={`menu-item ${item.popular ? 'popular' : ''}`}>
      {item.popular && <span className="popular-badge">Popular</span>}
      <div className="item-header">
        <h3 className="item-name">{item.name}</h3>
        <span className="item-price">₹{item.price}</span>
      </div>
      <p className="item-description">{item.description}</p>
      {item.tags && item.tags.length > 0 && (
        <div className="item-tags">
          {item.tags.map((tag, index) => (
            <span key={index} className={`tag ${getTagColor(tag)}`}>
              {tag.replace('-', ' ')}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuItem;