import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, Search, Menu, X, User, ChevronDown, Phone, Mail, MapPin, Gift, Truck, Shield, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { categories } from '../../data/products';

export default function Header() {
  const { cartItemsCount, state } = useApp();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showCategoriesDropdown, setShowCategoriesDropdown] = React.useState(false);
  const [showServicesDropdown, setShowServicesDropdown] = React.useState(false);

  const isActive = (path) => location.pathname === path;

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const navLinks = [
    { path: '/', label: 'Home' },
    { 
      path: '/products', 
      label: 'All Products',
      hasDropdown: false
    },
    {
      path: '#',
      label: 'Categories',
      hasDropdown: true,
      dropdownType: 'categories'
    },
    {
      path: '#',
      label: 'Services',
      hasDropdown: true,
      dropdownType: 'services'
    },
    { path: '/wishlist', label: 'Wishlist' },
    { path: '/account', label: 'Account' }
  ];

  const servicesMenu = [
    { icon: Truck, label: 'Free Shipping', description: 'On orders over $50', path: '/shipping' },
    { icon: Shield, label: 'Warranty', description: '1-year protection', path: '/warranty' },
    { icon: Gift, label: 'Gift Cards', description: 'Perfect for everyone', path: '/gift-cards' },
    { icon: Phone, label: 'Support', description: '24/7 customer service', path: '/support' }
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-900 text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="w-3 h-3" />
                <span>1-800-ECOSHOP</span>
              </div>
              <div className="hidden md:flex items-center space-x-2">
                <Mail className="w-3 h-3" />
                <span>support@ecoshop.com</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Star className="w-3 h-3 text-yellow-400" />
                <span>Free shipping on orders $50+</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 mr-8">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="text-xl font-bold text-gray-900">EcoShop</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6">
              {navLinks.map((link) => (
                <div
                  key={link.path}
                  className="relative group"
                  onMouseEnter={() => {
                    if (link.dropdownType === 'categories') setShowCategoriesDropdown(true);
                    if (link.dropdownType === 'services') setShowServicesDropdown(true);
                  }}
                  onMouseLeave={() => {
                    if (link.dropdownType === 'categories') setShowCategoriesDropdown(false);
                    if (link.dropdownType === 'services') setShowServicesDropdown(false);
                  }}
                >
                  {link.hasDropdown ? (
                    <button className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors py-2">
                      <span>{link.label}</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  ) : (
                    <Link
                      to={link.path}
                      className={`text-sm font-medium transition-colors py-2 ${
                        isActive(link.path)
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-gray-700 hover:text-blue-600'
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}

                  {/* Categories Dropdown */}
                  {link.dropdownType === 'categories' && showCategoriesDropdown && (
                    <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <h3 className="font-semibold text-gray-900">Shop by Category</h3>
                      </div>
                      {categories.map((category) => (
                        <Link
                          key={category.id}
                          to={`/products?category=${category.id}`}
                          className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                        >
                          <span className="text-2xl">{category.icon}</span>
                          <span className="text-sm font-medium text-gray-700">{category.name}</span>
                        </Link>
                      ))}
                      <div className="border-t border-gray-100 mt-2 pt-2">
                        <Link
                          to="/products"
                          className="block px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors"
                        >
                          View All Products →
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* Services Dropdown */}
                  {link.dropdownType === 'services' && showServicesDropdown && (
                    <div className="absolute top-full left-0 mt-1 w-80 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <h3 className="font-semibold text-gray-900">Our Services</h3>
                      </div>
                      {servicesMenu.map((service) => {
                        const Icon = service.icon;
                        return (
                          <Link
                            key={service.path}
                            to={service.path}
                            className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                          >
                            <div className="bg-blue-100 p-2 rounded-lg">
                              <Icon className="w-4 h-4 text-blue-600" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">{service.label}</div>
                              <div className="text-xs text-gray-600">{service.description}</div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  />
                </div>
              </form>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              {/* Search Toggle - Mobile */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="md:hidden text-gray-700 hover:text-blue-600 transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* User Account */}
              <Link
                to="/account"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                <User className="w-5 h-5" />
              </Link>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative text-gray-700 hover:text-blue-600 transition-colors"
              >
                <Heart className="w-5 h-5" />
                {state.wishlist.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {state.wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative text-gray-700 hover:text-blue-600 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden text-gray-700 hover:text-blue-600"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchOpen && (
          <div className="md:hidden border-t border-gray-200 p-4">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  autoFocus
                />
              </div>
            </form>
          </div>
        )}

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 bg-white">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => {
                if (link.hasDropdown && link.dropdownType === 'categories') {
                  return (
                    <div key={link.path} className="space-y-2">
                      <div className="text-sm font-semibold text-gray-900 px-4">Categories</div>
                      {categories.map((category) => (
                        <Link
                          key={category.id}
                          to={`/products?category=${category.id}`}
                          onClick={() => setIsMenuOpen(false)}
                          className="flex items-center space-x-3 px-6 py-2 text-sm text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                        >
                          <span>{category.icon}</span>
                          <span>{category.name}</span>
                        </Link>
                      ))}
                    </div>
                  );
                } else if (link.hasDropdown && link.dropdownType === 'services') {
                  return (
                    <div key={link.path} className="space-y-2">
                      <div className="text-sm font-semibold text-gray-900 px-4">Services</div>
                      {servicesMenu.map((service) => {
                        const Icon = service.icon;
                        return (
                          <Link
                            key={service.path}
                            to={service.path}
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center space-x-3 px-6 py-2 text-sm text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                          >
                            <Icon className="w-4 h-4" />
                            <div>
                              <div className="font-medium">{service.label}</div>
                              <div className="text-xs text-gray-500">{service.description}</div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  );
                } else if (!link.hasDropdown) {
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`px-4 py-2 text-sm font-medium transition-colors ${
                        isActive(link.path)
                          ? 'text-blue-600 bg-blue-50'
                          : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                }
                return null;
              })}
              
              <div className="border-t border-gray-200 pt-4 mt-4">
                <div className="flex items-center space-x-4 px-4">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">1-800-ECOSHOP</span>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}