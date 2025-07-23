import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useInView } from 'react-intersection-observer';

export default function RecentlyViewed() {
  const { state } = useApp();
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  if (state.recentlyViewed.length === 0) return null;

  return (
    <div ref={ref} className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recently Viewed</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {state.recentlyViewed.slice(0, 6).map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group"
            >
              <div className="aspect-w-1 aspect-h-1 bg-gray-200 rounded-lg overflow-hidden mb-2">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-24 object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h4 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                {product.name}
              </h4>
              <p className="text-sm font-bold text-gray-900">${product.price}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}