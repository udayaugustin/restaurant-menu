import React from 'react';

const Header = ({ restaurant }) => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="restaurant-name">{restaurant.name}</h1>
        <p className="tagline">{restaurant.tagline}</p>
        <div className="restaurant-info">
          <span className="info-item">📍 {restaurant.address}</span>
          <span className="info-item">📞 {restaurant.phone}</span>
          <span className="info-item">🕐 {restaurant.hours}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;