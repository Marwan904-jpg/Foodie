import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, User as UserIcon, Menu as MenuIcon, Search, Star, Clock, MapPin, Trash2, Plus, Minus, Home, CreditCard, LayoutDashboard, Settings, LogOut, CheckCircle, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { RESTAURANTS, MENU_ITEMS, USERS } from './constants';
import { MenuItem, CartItem, OrderStatus, Restaurant as RestaurantType, User } from './types';

// --- Components ---

// 1. Navigation Bar
const Navbar = ({ cartCount }: { cartCount: number }) => {
  const location = useLocation();
  const isAdmin = location.pathname.includes('/admin');

  if (isAdmin) return null; // Admin has its own sidebar

  return (
    <nav className="sticky top-0 z-50 bg-dark-900/95 backdrop-blur-md border-b border-gray-800 py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-primary-500 p-1.5 rounded-lg">
            <ShoppingBag className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">Foodie</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8 text-gray-300">
          <Link to="/" className="hover:text-primary-500 transition-colors">Home</Link>
          <Link to="/menu" className="hover:text-primary-500 transition-colors">Menu</Link>
          <Link to="/orders" className="hover:text-primary-500 transition-colors">My Orders</Link>
          <Link to="/admin" className="hover:text-primary-500 transition-colors text-xs uppercase tracking-wider border border-gray-700 px-2 py-1 rounded">Admin View</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative p-2 hover:bg-gray-800 rounded-full transition-colors group">
            <ShoppingCart className="w-6 h-6 text-gray-300 group-hover:text-primary-500" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-primary-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
          <Link to="/login" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors">
            <UserIcon className="w-5 h-5 text-gray-300" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

// 2. Footer
const Footer = () => {
  const location = useLocation();
  if (location.pathname.includes('/admin')) return null;

  return (
    <footer className="bg-dark-900 border-t border-gray-800 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
             <div className="bg-primary-500 p-1 rounded">
                <ShoppingBag className="w-5 h-5 text-white" />
             </div>
             <span className="text-xl font-bold text-white">Foodie</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Order from thousands of local restaurants with just a few clicks. Fast delivery to your doorstep.
          </p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Foodie</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-primary-500">About Us</a></li>
            <li><a href="#" className="hover:text-primary-500">Careers</a></li>
            <li><a href="#" className="hover:text-primary-500">Press</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Legal</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-primary-500">Terms of Service</a></li>
            <li><a href="#" className="hover:text-primary-500">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary-500">Cookie Policy</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
             {/* Social Icons Placeholder */}
             <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white cursor-pointer transition-colors">f</div>
             <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white cursor-pointer transition-colors">t</div>
             <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white cursor-pointer transition-colors">in</div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
        © 2024 Foodie Inc. All rights reserved.
      </div>
    </footer>
  );
};

// 3. Home Page
const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-[500px] w-full bg-dark-800 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero Food" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-3xl px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Find your next favorite meal
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Order from thousands of local restaurants with just a few clicks.
          </p>
          <div className="flex items-center bg-white rounded-lg p-2 max-w-xl mx-auto shadow-xl">
            <Search className="text-gray-400 ml-3 w-6 h-6" />
            <input 
              type="text" 
              placeholder="Search for restaurants or cuisines..." 
              className="flex-1 p-3 outline-none text-gray-800"
            />
            <button className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-md font-semibold transition-colors">
              Find Food
            </button>
          </div>
        </div>
      </div>

      {/* Categories / Filters */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex gap-4 overflow-x-auto pb-4 mb-8">
          {['All', 'Pizza', 'Sushi', 'Burgers', 'Top Rated', 'Free Delivery'].map((cat, idx) => (
            <button 
              key={cat}
              className={`flex items-center gap-2 px-6 py-2 rounded-full whitespace-nowrap transition-colors ${
                idx === 0 
                ? 'bg-primary-600 text-white' 
                : 'bg-dark-800 text-gray-300 hover:bg-dark-700'
              }`}
            >
              {idx === 0 && <span className="text-lg">🍽️</span>}
              {cat}
            </button>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-white mb-6">Featured Restaurants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESTAURANTS.map((restaurant) => (
            <div 
              key={restaurant.id} 
              onClick={() => navigate('/menu')}
              className="bg-dark-800 rounded-xl overflow-hidden cursor-pointer hover:transform hover:scale-[1.02] transition-all duration-300 shadow-lg border border-gray-800"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
                {restaurant.isFeatured && (
                  <span className="absolute top-3 left-3 bg-primary-600 text-white text-xs font-bold px-2 py-1 rounded">
                    Featured
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-white mb-1">{restaurant.name}</h3>
                <div className="flex items-center text-gray-400 text-sm mb-3">
                  <span className="flex items-center mr-3 text-white">
                    <Star className="w-4 h-4 fill-primary-500 text-primary-500 mr-1" />
                    {restaurant.rating}
                  </span>
                  <span>• {restaurant.tags[0]}</span>
                  <span className="mx-2">•</span>
                  <span>{restaurant.deliveryTime}</span>
                </div>
                {restaurant.id === '1' && <p className="text-red-400 text-xs font-semibold">20% Off</p>}
                {restaurant.id === '2' && <p className="text-green-400 text-xs font-semibold">Free Delivery</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 4. Menu Page
const MenuPage = ({ addToCart }: { addToCart: (item: MenuItem) => void }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-2">Our Menu</h1>
        <p className="text-gray-400">Explore our delicious range of freshly prepared meals.</p>
        
        <div className="flex gap-3 mt-6">
          {['Appetizers', 'Main Courses', 'Desserts', 'Drinks'].map((cat, idx) => (
            <button 
              key={cat}
              className={`px-5 py-2 rounded-full text-sm font-medium ${
                idx === 1 ? 'bg-gray-700 text-white' : 'bg-dark-800 text-gray-400 hover:bg-dark-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MENU_ITEMS.map((item) => (
          <div key={item.id} className="bg-dark-800 rounded-xl overflow-hidden border border-gray-800 flex flex-col">
            <div className="h-56 overflow-hidden">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
              <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.description}</p>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-2xl font-bold text-white">${item.price.toFixed(2)}</span>
                <button 
                  onClick={() => addToCart(item)}
                  className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 5. Cart Page
const CartPage = ({ cart, updateQuantity, removeFromCart }: { 
  cart: CartItem[], 
  updateQuantity: (id: string, delta: number) => void, 
  removeFromCart: (id: string) => void 
}) => {
  const navigate = useNavigate();
  
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = 5.00;
  const taxes = subtotal * 0.08;
  const total = subtotal + deliveryFee + taxes;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="w-24 h-24 bg-dark-800 rounded-full flex items-center justify-center mb-6">
          <ShoppingCart className="w-10 h-10 text-gray-500" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
        <p className="text-gray-400 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/menu" className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-500">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-white mb-2">My Cart</h1>
      <p className="text-gray-400 mb-8">Review your selections before proceeding to checkout.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-dark-800 rounded-xl p-4 flex items-center border border-gray-800">
              <img src={item.image} alt={item.name} className="w-24 h-24 rounded-lg object-cover" />
              <div className="ml-6 flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-lg font-bold text-white">{item.name}</h3>
                  <span className="text-lg font-bold text-white">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                <p className="text-gray-400 text-sm mb-4">{item.description.substring(0, 40)}...</p>
                <div className="flex justify-between items-center">
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-400 text-sm font-medium hover:text-red-300"
                  >
                    Remove
                  </button>
                  <div className="flex items-center bg-dark-900 rounded-lg p-1">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center text-white font-medium">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="mt-8">
             <Link to="/menu" className="text-primary-500 hover:text-primary-400 flex items-center gap-2">
                <ChevronLeft className="w-4 h-4" />
                Continue Shopping
             </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-dark-800 rounded-xl p-6 border border-gray-800 sticky top-24">
            <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Taxes</span>
                <span>${taxes.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-700 pt-4 flex justify-between text-white text-xl font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            
            <button 
              onClick={() => navigate('/tracking')}
              className="w-full bg-primary-600 hover:bg-primary-500 text-white py-4 rounded-lg font-bold transition-colors mb-4"
            >
              Proceed to Checkout
            </button>
            
            <div className="text-center">
                <p className="text-gray-500 text-xs mb-2">ACCEPTED PAYMENT METHODS</p>
                <div className="flex justify-center gap-2">
                   {[1,2,3,4].map(i => (
                       <div key={i} className="w-8 h-5 bg-gray-700 rounded"></div>
                   ))}
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 6. Tracking Page
const TrackingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
         <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/20 rounded-full mb-6">
            <CheckCircle className="w-8 h-8 text-green-500" />
         </div>
         <h1 className="text-3xl font-bold text-white mb-2">Your Order is Confirmed!</h1>
         <p className="text-gray-400">Order ID: #12345-67890</p>
         <p className="text-gray-500 text-sm mt-2">A confirmation email has been sent to your inbox.</p>
      </div>

      <div className="bg-white rounded-xl overflow-hidden mb-8 text-gray-900">
         <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-4 mb-8">
               <div className="w-16 h-16 bg-amber-900 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🍔</span>
               </div>
               <div>
                  <h3 className="text-xl font-bold">Arriving in 15-20 mins</h3>
                  <p className="text-gray-500">The Burger Joint</p>
               </div>
               <div className="ml-auto text-right">
                   <p className="font-semibold">Estimated: 12:45 PM</p>
               </div>
            </div>

            {/* Progress Bar */}
            <div className="relative px-4 pb-8">
               <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2"></div>
               <div className="absolute top-1/2 left-0 w-3/4 h-1 bg-black -translate-y-1/2"></div>
               
               <div className="relative flex justify-between text-xs font-medium text-gray-500">
                  <div className="flex flex-col items-center gap-2">
                     <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center z-10">✓</div>
                     <span>Order Placed</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                     <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center z-10">✓</div>
                     <span>Preparing</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                     <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center z-10">🚚</div>
                     <span className="text-black font-bold">On its Way</span>
                  </div>
                   <div className="flex flex-col items-center gap-2">
                     <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center z-10">🏠</div>
                     <span>Delivered</span>
                  </div>
               </div>
            </div>
         </div>
         
         <div className="p-0">
            <div className="h-64 bg-gray-100 relative">
               {/* Mock Map */}
               <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-122.40476,37.78193,14,0/800x400@2x?access_token=Pk.mock')] bg-cover bg-center opacity-50"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-gray-500 font-medium">Map View Simulation</p>
               </div>
            </div>
         </div>
      </div>

      <div className="flex gap-4">
         <button 
           onClick={() => navigate('/menu')}
           className="flex-1 bg-primary-600 hover:bg-primary-500 text-white py-4 rounded-lg font-bold transition-colors"
         >
           Order Something Else
         </button>
         <button 
           onClick={() => navigate('/')}
           className="flex-1 bg-dark-800 hover:bg-dark-700 text-white border border-gray-700 py-4 rounded-lg font-bold transition-colors"
         >
           Back to Homepage
         </button>
      </div>
    </div>
  );
};

// 7. Login Page
const LoginPage = () => {
  const navigate = useNavigate();
  return (
     <div className="min-h-[80vh] flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
           <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Login</h2>
           
           <div className="space-y-6">
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                 <input type="email" placeholder="Enter your email" className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black text-gray-900" />
              </div>
              
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                 <input type="password" placeholder="Enter your password" className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black text-gray-900" />
              </div>
              
              <div className="flex justify-end">
                 <a href="#" className="text-sm text-gray-600 hover:underline">Forgot Password?</a>
              </div>
              
              <button onClick={() => navigate('/')} className="w-full bg-dark-900 text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors">
                 Login
              </button>
              
              <div className="text-center mt-4">
                 <button className="text-sm text-gray-900 hover:underline">Switch to Register</button>
              </div>
           </div>
        </div>
     </div>
  )
}

// 8. Admin Dashboard
const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');

  return (
    <div className="flex min-h-screen bg-dark-900 text-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-800 flex flex-col fixed h-full bg-dark-900">
         <div className="p-6">
            <h2 className="text-xl font-bold">Admin Panel</h2>
         </div>
         <nav className="flex-1 px-4 space-y-2">
            <button onClick={() => setActiveTab('dashboard')} className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-primary-600/20 text-primary-500' : 'text-gray-400 hover:bg-dark-800'}`}>
               <LayoutDashboard className="w-5 h-5" />
               Dashboard
            </button>
            <button onClick={() => setActiveTab('orders')} className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${activeTab === 'orders' ? 'bg-primary-600/20 text-primary-500' : 'text-gray-400 hover:bg-dark-800'}`}>
               <ShoppingBag className="w-5 h-5" />
               Orders
            </button>
            <button onClick={() => setActiveTab('users')} className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${activeTab === 'users' ? 'bg-primary-600/20 text-primary-500' : 'text-gray-400 hover:bg-dark-800'}`}>
               <UserIcon className="w-5 h-5" />
               Users
            </button>
            <button onClick={() => setActiveTab('menu')} className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${activeTab === 'menu' ? 'bg-primary-600/20 text-primary-500' : 'text-gray-400 hover:bg-dark-800'}`}>
               <MenuIcon className="w-5 h-5" />
               Menu Management
            </button>
            <button onClick={() => setActiveTab('settings')} className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-colors ${activeTab === 'settings' ? 'bg-primary-600/20 text-primary-500' : 'text-gray-400 hover:bg-dark-800'}`}>
               <Settings className="w-5 h-5" />
               Settings
            </button>
         </nav>
         <div className="p-4 border-t border-gray-800">
             <Link to="/" className="flex items-center gap-3 w-full px-4 py-3 text-gray-400 hover:text-white transition-colors">
               <LogOut className="w-5 h-5" />
               Exit Admin
             </Link>
         </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
         {activeTab === 'users' && (
            <div>
               <div className="mb-8">
                  <h1 className="text-3xl font-bold mb-2">User Management</h1>
                  <p className="text-gray-400">Manage all registered users on the platform.</p>
               </div>
               
               <div className="flex justify-between items-center mb-6">
                  <div className="relative w-96">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                     <input type="text" placeholder="Search by name or email..." className="w-full bg-dark-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 outline-none focus:border-primary-500 text-sm" />
                  </div>
                  <div className="flex gap-3">
                     <button className="px-4 py-2 border border-gray-700 rounded-lg text-sm text-gray-300 hover:bg-dark-800">Status: All</button>
                     <button className="px-4 py-2 border border-gray-700 rounded-lg text-sm text-gray-300 hover:bg-dark-800">Filter</button>
                  </div>
               </div>

               <div className="bg-dark-800 rounded-xl border border-gray-700 overflow-hidden">
                  <table className="w-full text-left">
                     <thead className="bg-dark-900 text-gray-400 text-xs uppercase tracking-wider">
                        <tr>
                           <th className="px-6 py-4 font-medium">User</th>
                           <th className="px-6 py-4 font-medium">Email</th>
                           <th className="px-6 py-4 font-medium">Joined On</th>
                           <th className="px-6 py-4 font-medium">Status</th>
                           <th className="px-6 py-4 font-medium">Actions</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-700">
                        {USERS.map((user) => (
                           <tr key={user.id} className="hover:bg-dark-700/50">
                              <td className="px-6 py-4 flex items-center gap-3">
                                 <img src={user.avatar} alt="" className="w-8 h-8 rounded-full" />
                                 <span className="font-medium">{user.name}</span>
                              </td>
                              <td className="px-6 py-4 text-gray-400">{user.email}</td>
                              <td className="px-6 py-4 text-gray-400">{user.joinedOn}</td>
                              <td className="px-6 py-4">
                                 <span className={`px-2 py-1 rounded text-xs font-medium ${user.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                    {user.status}
                                 </span>
                              </td>
                              <td className="px-6 py-4 text-gray-400 text-sm">
                                 <button className="hover:text-white mr-3">Block</button>
                                 <button className="hover:text-red-400">Delete</button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
                  <div className="p-4 border-t border-gray-700 text-gray-500 text-sm">
                     Showing 1 to {USERS.length} of 97 results
                  </div>
               </div>
            </div>
         )}
         {activeTab === 'menu' && (
             <div>
                <div className="flex justify-between items-end mb-8">
                   <div>
                       <h1 className="text-3xl font-bold mb-2">Menu Management</h1>
                       <p className="text-gray-400">View, add, edit, and remove menu items.</p>
                   </div>
                   <button className="bg-primary-600 hover:bg-primary-500 px-4 py-2 rounded-lg font-medium flex items-center gap-2 text-sm">
                      <Plus className="w-4 h-4" /> Add New Item
                   </button>
                </div>
                
                <div className="bg-dark-800 rounded-xl border border-gray-700 overflow-hidden">
                   <div className="p-4 border-b border-gray-700">
                       <div className="relative w-full">
                         <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                         <input type="text" placeholder="Search for a menu item..." className="w-full bg-dark-900 border border-gray-700 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-primary-500 text-sm" />
                      </div>
                   </div>
                   <table className="w-full text-left">
                     <thead className="bg-dark-900 text-gray-400 text-xs uppercase tracking-wider">
                        <tr>
                           <th className="px-6 py-4 font-medium">Item Name</th>
                           <th className="px-6 py-4 font-medium">Category</th>
                           <th className="px-6 py-4 font-medium">Price</th>
                           <th className="px-6 py-4 font-medium">Actions</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-700">
                        {MENU_ITEMS.map((item) => (
                           <tr key={item.id} className="hover:bg-dark-700/50">
                              <td className="px-6 py-4 font-medium">{item.name}</td>
                              <td className="px-6 py-4 text-gray-400">{item.category}</td>
                              <td className="px-6 py-4 text-gray-400">${item.price.toFixed(2)}</td>
                              <td className="px-6 py-4 text-gray-400 text-sm">
                                 <button className="hover:text-primary-500 mr-4 flex items-center gap-1 float-left"><span className="text-xs">Edit</span></button>
                                 <button className="hover:text-red-400 flex items-center gap-1"><Trash2 className="w-3 h-3"/> Delete</button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
                </div>
             </div>
         )}
         {(activeTab === 'dashboard' || activeTab === 'orders' || activeTab === 'settings') && (
            <div className="flex items-center justify-center h-[60vh] text-gray-500">
               <div className="text-center">
                  <Settings className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>This panel is currently under construction.</p>
               </div>
            </div>
         )}
      </main>
    </div>
  );
};

// 9. Main App Component
const App = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <Router>
      <div className="bg-dark-900 min-h-screen text-gray-100 font-sans">
        <Navbar cartCount={cart.reduce((a, b) => a + b.quantity, 0)} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage addToCart={addToCart} />} />
          <Route path="/cart" element={<CartPage cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} />} />
          <Route path="/orders" element={<div className="p-12 text-center text-gray-500">My Orders - Coming Soon</div>} />
          <Route path="/tracking" element={<TrackingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;