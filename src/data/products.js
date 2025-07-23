export const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299.99,
    originalPrice: 399.99,
    category: "electronics",
    rating: 4.5,
    reviews: 128,
    image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
    images: [
      "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
      "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg"
    ],
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
    features: ["Noise Cancellation", "30hr Battery", "Wireless", "Premium Audio"],
    sizes: [],
    colors: ["Black", "White", "Silver"],
    inStock: true
  },
  {
    id: 2,
    name: "Classic White Sneakers",
    price: 89.99,
    originalPrice: 129.99,
    category: "shoes",
    rating: 4.2,
    reviews: 256,
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
    images: [
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
      "https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg"
    ],
    description: "Comfortable and stylish white sneakers perfect for everyday wear. Made with premium materials.",
    features: ["Comfortable Sole", "Premium Materials", "Lightweight", "Durable"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["White", "Black", "Gray"],
    inStock: true
  },
  {
    id: 3,
    name: "Elegant Cotton T-Shirt",
    price: 24.99,
    originalPrice: 39.99,
    category: "clothing",
    rating: 4.7,
    reviews: 89,
    image: "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg",
    images: [
      "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg",
      "https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg"
    ],
    description: "Soft and comfortable cotton t-shirt with a modern fit. Perfect for casual occasions.",
    features: ["100% Cotton", "Modern Fit", "Breathable", "Easy Care"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black", "Navy", "Gray", "Red"],
    inStock: true
  },
  {
    id: 4,
    name: "Smart Fitness Watch",
    price: 199.99,
    originalPrice: 249.99,
    category: "electronics",
    rating: 4.4,
    reviews: 342,
    image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg",
    images: [
      "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg",
      "https://images.pexels.com/photos/1381679/pexels-photo-1381679.jpeg"
    ],
    description: "Advanced fitness tracker with heart rate monitoring, GPS, and smartphone integration.",
    features: ["Heart Rate Monitor", "GPS Tracking", "Water Resistant", "7-Day Battery"],
    sizes: ["S", "M", "L"],
    colors: ["Black", "White", "Rose Gold", "Silver"],
    inStock: true
  },
  {
    id: 5,
    name: "Leather Crossbody Bag",
    price: 79.99,
    originalPrice: 119.99,
    category: "accessories",
    rating: 4.6,
    reviews: 167,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg",
    images: [
      "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg",
      "https://images.pexels.com/photos/1007018/pexels-photo-1007018.jpeg"
    ],
    description: "Stylish leather crossbody bag with multiple compartments. Perfect for daily use.",
    features: ["Genuine Leather", "Multiple Compartments", "Adjustable Strap", "Compact Design"],
    sizes: [],
    colors: ["Brown", "Black", "Tan"],
    inStock: true
  },
  {
    id: 6,
    name: "Running Athletic Shoes",
    price: 119.99,
    originalPrice: 159.99,
    category: "shoes",
    rating: 4.3,
    reviews: 203,
    image: "https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg",
    images: [
      "https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg",
      "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg"
    ],
    description: "High-performance running shoes with advanced cushioning and breathable mesh upper.",
    features: ["Advanced Cushioning", "Breathable Mesh", "Lightweight", "Non-Slip Sole"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["Blue", "Black", "White", "Red"],
    inStock: true
  },
  {
    id: 7,
    name: "Casual Denim Jacket",
    price: 69.99,
    originalPrice: 99.99,
    category: "clothing",
    rating: 4.1,
    reviews: 94,
    image: "https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg",
    images: [
      "https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg",
      "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg"
    ],
    description: "Classic denim jacket with a modern twist. Perfect for layering in any season.",
    features: ["Premium Denim", "Classic Fit", "Multiple Pockets", "Versatile Style"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Blue", "Black", "White"],
    inStock: true
  },
  {
    id: 8,
    name: "Wireless Bluetooth Speaker",
    price: 49.99,
    originalPrice: 79.99,
    category: "electronics",
    rating: 4.0,
    reviews: 156,
    image: "https://images.pexels.com/photos/1201694/pexels-photo-1201694.jpeg",
    images: [
      "https://images.pexels.com/photos/1201694/pexels-photo-1201694.jpeg",
      "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg"
    ],
    description: "Portable Bluetooth speaker with rich sound quality and long battery life.",
    features: ["Portable Design", "Rich Sound", "12hr Battery", "Water Resistant"],
    sizes: [],
    colors: ["Black", "Blue", "Red", "Gray"],
    inStock: true
  }
];

export const reviews = [
  {
    id: 1,
    productId: 1,
    userId: "user1",
    userName: "Sarah Johnson",
    rating: 5,
    comment: "Amazing sound quality! The noise cancellation works perfectly and the battery life is incredible.",
    date: "2024-12-15",
    verified: true,
    helpful: 12
  },
  {
    id: 2,
    productId: 1,
    userId: "user2",
    userName: "Mike Chen",
    rating: 4,
    comment: "Great headphones overall. Comfortable for long listening sessions. Only minor issue is they're a bit heavy.",
    date: "2024-12-10",
    verified: true,
    helpful: 8
  },
  {
    id: 3,
    productId: 2,
    userId: "user3",
    userName: "Emma Davis",
    rating: 5,
    comment: "Perfect fit and super comfortable! I wear them all day and my feet don't hurt at all.",
    date: "2024-12-12",
    verified: true,
    helpful: 15
  },
  {
    id: 4,
    productId: 3,
    userId: "user4",
    userName: "Alex Rodriguez",
    rating: 4,
    comment: "Good quality cotton and the fit is true to size. Colors wash well too.",
    date: "2024-12-08",
    verified: false,
    helpful: 6
  }
];

export const categories = [
  { id: "electronics", name: "Electronics", icon: "📱" },
  { id: "clothing", name: "Clothing", icon: "👕" },
  { id: "shoes", name: "Shoes", icon: "👟" },
  { id: "accessories", name: "Accessories", icon: "👜" }
];

export const coupons = [
  {
    code: "WELCOME10",
    discount: 10,
    type: "percentage",
    minAmount: 50,
    description: "10% off orders over $50",
    expiryDate: "2025-12-31",
    active: true
  },
  {
    code: "SAVE20",
    discount: 20,
    type: "fixed",
    minAmount: 100,
    description: "$20 off orders over $100",
    expiryDate: "2025-12-31",
    active: true
  },
  {
    code: "FREESHIP",
    discount: 0,
    type: "shipping",
    minAmount: 25,
    description: "Free shipping on orders over $25",
    expiryDate: "2025-12-31",
    active: true
  }
];