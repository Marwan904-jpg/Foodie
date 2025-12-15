import { MenuItem, Restaurant, User } from './types';

export const RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'The Italian Corner',
    rating: 4.5,
    deliveryTime: '25-35 min',
    image: 'https://picsum.photos/seed/food1/400/300',
    tags: ['Italian', 'Pizza', 'Pasta'],
    isFeatured: true
  },
  {
    id: '2',
    name: 'Sushi Central',
    rating: 4.8,
    deliveryTime: '30-40 min',
    image: 'https://picsum.photos/seed/food2/400/300',
    tags: ['Japanese', 'Sushi', 'Asian'],
    isFeatured: true
  },
  {
    id: '3',
    name: 'Burger Haven',
    rating: 4.6,
    deliveryTime: '20-30 min',
    image: 'https://picsum.photos/seed/food3/400/300',
    tags: ['American', 'Burgers', 'Fast Food'],
    isFeatured: true
  },
  {
    id: '4',
    name: 'Green Leaf Salad Co.',
    rating: 4.9,
    deliveryTime: '15-25 min',
    image: 'https://picsum.photos/seed/food4/400/300',
    tags: ['Healthy', 'Salads', 'Vegan']
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Margherita Pizza',
    description: 'Extra cheese, Thin crust, fresh basil leaves',
    price: 12.99,
    category: 'Pizza',
    image: 'https://picsum.photos/seed/pizza/200/200'
  },
  {
    id: 'm2',
    name: 'Caesar Salad',
    description: 'Romaine lettuce, croutons, parmesan, extra dressing',
    price: 9.50,
    category: 'Salads',
    image: 'https://picsum.photos/seed/salad/200/200'
  },
  {
    id: 'm3',
    name: 'Garlic Breadsticks',
    description: 'Served with warm marinara sauce',
    price: 11.98,
    category: 'Sides',
    image: 'https://picsum.photos/seed/garlic/200/200'
  },
  {
    id: 'm4',
    name: 'Spaghetti Carbonara',
    description: 'Creamy pasta with pancetta, egg, and parmesan',
    price: 16.00,
    category: 'Pasta',
    image: 'https://picsum.photos/seed/carbonara/200/200'
  },
  {
    id: 'm5',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a molten center',
    price: 9.50,
    category: 'Desserts',
    image: 'https://picsum.photos/seed/cake/200/200'
  },
  {
    id: 'm6',
    name: 'Grilled Salmon',
    description: 'Served with roasted vegetables and lemon-dill sauce',
    price: 22.00,
    category: 'Main Courses',
    image: 'https://picsum.photos/seed/salmon/200/200'
  }
];

export const USERS: User[] = [
  { id: '1', name: 'Jane Cooper', email: 'jane.cooper@example.com', joinedOn: '2023-10-26', status: 'Active', avatar: 'https://picsum.photos/seed/user1/40' },
  { id: '2', name: 'Cody Fisher', email: 'cody.fisher@example.com', joinedOn: '2023-10-25', status: 'Active', avatar: 'https://picsum.photos/seed/user2/40' },
  { id: '3', name: 'Sam Wilson', email: 'sam.wilson@example.com', joinedOn: '2023-10-24', status: 'Blocked', avatar: 'https://picsum.photos/seed/user3/40' },
  { id: '4', name: 'Kristin Watson', email: 'kristin.watson@example.com', joinedOn: '2023-10-23', status: 'Active', avatar: 'https://picsum.photos/seed/user4/40' },
];