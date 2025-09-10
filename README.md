# Restaurant Menu Application

A modern, responsive restaurant menu display application built with React.

## Features

- **Clean, Modern Design**: Beautiful gradient header and card-based menu items
- **Category Navigation**: Browse menu by categories (Appetizers, Main Courses, Desserts, Beverages)
- **Search Functionality**: Search for menu items by name or description
- **Dietary Filters**: Filter by dietary preferences:
  - Vegetarian
  - Vegan
  - Gluten-Free
  - Spicy items
  - Popular items
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Visual Tags**: Color-coded dietary tags for easy identification
- **Popular Items Badge**: Highlights customer favorites

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd restaurant-menu
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and visit:
```
http://localhost:3000
```

## Project Structure

```
restaurant-menu/
├── src/
│   ├── components/
│   │   ├── Header.js         # Restaurant header component
│   │   ├── Menu.js           # Main menu container with filters
│   │   └── MenuItem.js       # Individual menu item card
│   ├── data/
│   │   └── menuData.js       # Restaurant and menu data
│   ├── App.js                # Main application component
│   ├── App.css               # Application styles
│   └── index.js              # Application entry point
├── public/
└── package.json
```

## Customization

### Updating Restaurant Information

Edit `src/data/menuData.js` to update:
- Restaurant name, tagline, hours, phone, and address
- Menu categories and items
- Prices and descriptions
- Dietary tags

### Styling

Modify `src/App.css` to customize:
- Color scheme (gradient colors in header and buttons)
- Font sizes and spacing
- Card layouts and hover effects
- Tag colors for dietary preferences

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Technologies Used

- React 17
- CSS3 with Flexbox and Grid
- ES6+ JavaScript

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.