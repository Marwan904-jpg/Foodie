export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  calories?: number;
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  deliveryTime: string;
  image: string;
  tags: string[];
  isFeatured?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  joinedOn: string;
  status: 'Active' | 'Blocked';
  avatar: string;
}

export enum OrderStatus {
  Placed = 'Order Placed',
  Preparing = 'Preparing',
  OnWay = 'On its Way',
  Delivered = 'Delivered'
}