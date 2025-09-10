const menuData = {
  restaurant: {
    name: "Village Food Restaurant",
    tagline: "Fresh • Local • Delicious",
    hours: "Mon-Sun: 7:00 AM - 11:00 PM",
    phone: "+91 44 2234 5678",
    address: "Anna Nagar, Chennai, Tamil Nadu 600040"
  },
  categories: [
    {
      id: "appetizers",
      name: "Appetizers",
      icon: "🥗",
      items: [
        {
          id: "app1",
          name: "Crispy Calamari",
          description: "Fresh squid rings, lightly battered and fried, served with marinara sauce",
          price: 299,
          tags: ["seafood"],
          popular: true
        },
        {
          id: "app2",
          name: "Bruschetta Trio",
          description: "Toasted bread topped with tomato basil, mushroom, and roasted pepper",
          price: 249,
          tags: ["vegetarian"],
          popular: false
        },
        {
          id: "app3",
          name: "Spinach & Artichoke Dip",
          description: "Creamy blend of spinach, artichokes, and cheese served with tortilla chips",
          price: 279,
          tags: ["vegetarian", "gluten-free-option"],
          popular: true
        },
        {
          id: "app4",
          name: "Buffalo Wings",
          description: "Classic chicken wings tossed in buffalo sauce, served with celery and blue cheese",
          price: 329,
          tags: ["spicy"],
          popular: true
        },
        {
          id: "app5",
          name: "Hummus Platter",
          description: "House-made hummus with vegetables, olives, and warm pita bread",
          price: 229,
          tags: ["vegan", "healthy"],
          popular: false
        }
      ]
    },
    {
      id: "mains",
      name: "Main Courses",
      icon: "🍽️",
      items: [
        {
          id: "main1",
          name: "Grilled Salmon",
          description: "Atlantic salmon with lemon butter sauce, served with seasonal vegetables and rice",
          price: 899,
          tags: ["seafood", "gluten-free", "healthy"],
          popular: true
        },
        {
          id: "main2",
          name: "New York Strip Steak",
          description: "12oz USDA prime beef, grilled to perfection with garlic mashed potatoes",
          price: 1299,
          tags: ["gluten-free"],
          popular: true
        },
        {
          id: "main3",
          name: "Chicken Parmesan",
          description: "Breaded chicken breast with marinara and mozzarella, served over spaghetti",
          price: 749,
          tags: [],
          popular: false
        },
        {
          id: "main4",
          name: "Vegetable Curry",
          description: "Mixed vegetables in aromatic coconut curry sauce, served with basmati rice",
          price: 649,
          tags: ["vegan", "gluten-free", "spicy"],
          popular: false
        },
        {
          id: "main5",
          name: "Shrimp Scampi",
          description: "Jumbo shrimp sautéed in white wine and garlic, served over linguine",
          price: 849,
          tags: ["seafood"],
          popular: true
        },
        {
          id: "main6",
          name: "Mushroom Risotto",
          description: "Creamy arborio rice with wild mushrooms, truffle oil, and parmesan",
          price: 699,
          tags: ["vegetarian", "gluten-free"],
          popular: false
        }
      ]
    },
    {
      id: "desserts",
      name: "Desserts",
      icon: "🍰",
      items: [
        {
          id: "des1",
          name: "New York Cheesecake",
          description: "Classic creamy cheesecake with berry compote",
          price: 349,
          tags: ["vegetarian"],
          popular: true
        },
        {
          id: "des2",
          name: "Chocolate Lava Cake",
          description: "Warm chocolate cake with molten center, served with vanilla ice cream",
          price: 379,
          tags: ["vegetarian"],
          popular: true
        },
        {
          id: "des3",
          name: "Tiramisu",
          description: "Traditional Italian dessert with espresso-soaked ladyfingers and mascarpone",
          price: 329,
          tags: ["vegetarian"],
          popular: false
        },
        {
          id: "des4",
          name: "Fresh Fruit Sorbet",
          description: "Selection of seasonal fruit sorbets",
          price: 249,
          tags: ["vegan", "gluten-free"],
          popular: false
        },
        {
          id: "des5",
          name: "Crème Brûlée",
          description: "Classic French custard with caramelized sugar top",
          price: 299,
          tags: ["vegetarian", "gluten-free"],
          popular: false
        }
      ]
    },
    {
      id: "beverages",
      name: "Beverages",
      icon: "☕",
      items: [
        {
          id: "bev1",
          name: "Fresh Squeezed Orange Juice",
          description: "Made fresh daily from premium oranges",
          price: 149,
          tags: ["vegan", "gluten-free", "healthy"],
          popular: false
        },
        {
          id: "bev2",
          name: "Artisan Coffee",
          description: "Locally roasted, fair-trade coffee",
          price: 99,
          tags: ["vegan", "gluten-free"],
          popular: true
        },
        {
          id: "bev3",
          name: "Iced Tea",
          description: "House-made sweet or unsweetened tea",
          price: 79,
          tags: ["vegan", "gluten-free"],
          popular: false
        },
        {
          id: "bev4",
          name: "Craft Soda Selection",
          description: "Variety of artisanal sodas",
          price: 119,
          tags: ["vegan", "gluten-free"],
          popular: false
        },
        {
          id: "bev5",
          name: "Fresh Lemonade",
          description: "House-made with fresh lemons and mint",
          price: 119,
          tags: ["vegan", "gluten-free"],
          popular: true
        },
        {
          id: "bev6",
          name: "Smoothie of the Day",
          description: "Fresh fruit blend, ask server for today's selection",
          price: 179,
          tags: ["vegan", "gluten-free", "healthy"],
          popular: false
        }
      ]
    }
  ]
};

export default menuData;