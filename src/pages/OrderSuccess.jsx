import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle, Home, Package } from 'lucide-react';

export default function OrderSuccess() {
  const location = useLocation();
  const orderId = location.state?.orderId || 'ORD-' + Date.now();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="mb-6">
          <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
          <p className="text-gray-600">Thank you for your purchase</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-600 mb-1">Order Number</p>
          <p className="text-lg font-semibold text-gray-900">{orderId}</p>
        </div>

        <div className="space-y-4 mb-8">
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <Package className="w-5 h-5" />
            <span>Your order will be processed within 1-2 business days</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <span>📧</span>
            <span>A confirmation email has been sent to your inbox</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <span>🚚</span>
            <span>Estimated delivery: 3-5 business days</span>
          </div>
        </div>

        <div className="space-y-3">
          <Link
            to="/"
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Home className="w-5 h-5" />
            <span>Continue Shopping</span>
          </Link>
          
          <Link
            to="/products"
            className="w-full border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-50 transition-colors block"
          >
            Browse Products
          </Link>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Need help?</strong> Contact our support team at support@ecoshop.com
          </p>
        </div>
      </div>
    </div>
  );
}