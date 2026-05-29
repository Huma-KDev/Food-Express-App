export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Zinger Burger',
    price: 800,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    description: 'Crispy fried chicken fillet with fresh lettuce, mayo & pickles in a toasted bun.',
    category: 'Burgers',
  },
  {
    id: 2,
    name: 'Garden Salad',
    price: 600,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    description: 'Fresh mixed greens, cherry tomatoes, cucumber, olives & house vinaigrette.',
    category: 'Salads',
  },
  {
    id: 3,
    name: 'Creamy Tomato Chicken',
    price: 1100,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80',
    description: 'Tender chicken in a rich, creamy tomato sauce served with garlic bread.',
    category: 'Mains',
  },
  {
    id: 4,
    name: 'Margherita Pizza',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    description: 'Classic pizza with San Marzano tomato sauce, fresh mozzarella & basil.',
    category: 'Pizza',
  },
  {
    id: 5,
    name: 'Penne Arrabbiata',
    price: 950,
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
    description: 'Al dente penne in a spicy tomato sauce with garlic, chili & fresh parsley.',
    category: 'Pasta',
  },
  {
    id: 6,
    name: 'BBQ Chicken Wings',
    price: 900,
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=80',
    description: 'Smoky BBQ glazed wings, slow-roasted until tender & caramelised.',
    category: 'Starters',
  },
  {
    id: 7,
    name: 'Chocolate Lava Cake',
    price: 550,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80',
    description: 'Warm chocolate cake with a molten fudge centre, served with vanilla ice cream.',
    category: 'Desserts',
  },
  {
    id: 8,
    name: 'Mango Lassi',
    price: 350,
    image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=800&q=80',
    description: 'Chilled blended mango, creamy yoghurt & a hint of cardamom.',
    category: 'Drinks',
  },
];
