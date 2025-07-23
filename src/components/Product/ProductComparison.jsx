import React from 'react';
import { X, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductComparison({ products, onRemove, onClose }) {
  if (products.length === 0) return null;

  const features = [...new Set(products.flatMap(p => p.features || []))];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Product Comparison</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left p-4 border-b">Product</th>
                  {products.map(product => (
                    <th key={product.id} className="text-center p-4 border-b min-w-[200px]">
                      <div className="space-y-2">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-20 h-20 object-cover rounded-lg mx-auto"
                        />
                        <Link
                          to={`/product/${product.id}`}
                          className="text-sm font-medium hover:text-blue-600 block"
                        >
                          {product.name}
                        </Link>
                        <button
                          onClick={() => onRemove(product.id)}
                          className="text-red-600 hover:text-red-800 text-xs"
                        >
                          Remove
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border-b font-medium">Price</td>
                  {products.map(product => (
                    <td key={product.id} className="text-center p-4 border-b">
                      <span className="text-lg font-bold">${product.price}</span>
                      {product.originalPrice && (
                        <div className="text-sm text-gray-500 line-through">
                          ${product.originalPrice}
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
                
                <tr>
                  <td className="p-4 border-b font-medium">Rating</td>
                  {products.map(product => (
                    <td key={product.id} className="text-center p-4 border-b">
                      <div className="flex justify-center items-center space-x-1">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(product.rating) 
                                  ? 'text-yellow-400 fill-current' 
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm">({product.reviews})</span>
                      </div>
                    </td>
                  ))}
                </tr>
                
                <tr>
                  <td className="p-4 border-b font-medium">Category</td>
                  {products.map(product => (
                    <td key={product.id} className="text-center p-4 border-b capitalize">
                      {product.category}
                    </td>
                  ))}
                </tr>
                
                {features.map(feature => (
                  <tr key={feature}>
                    <td className="p-4 border-b font-medium">{feature}</td>
                    {products.map(product => (
                      <td key={product.id} className="text-center p-4 border-b">
                        {product.features?.includes(feature) ? (
                          <span className="text-green-600">✓</span>
                        ) : (
                          <span className="text-gray-300">-</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
                
                <tr>
                  <td className="p-4 border-b font-medium">Colors</td>
                  {products.map(product => (
                    <td key={product.id} className="text-center p-4 border-b">
                      <div className="flex flex-wrap justify-center gap-1">
                        {product.colors?.map(color => (
                          <span
                            key={color}
                            className="text-xs bg-gray-100 px-2 py-1 rounded"
                          >
                            {color}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>
                
                {products.some(p => p.sizes?.length > 0) && (
                  <tr>
                    <td className="p-4 border-b font-medium">Sizes</td>
                    {products.map(product => (
                      <td key={product.id} className="text-center p-4 border-b">
                        <div className="flex flex-wrap justify-center gap-1">
                          {product.sizes?.map(size => (
                            <span
                              key={size}
                              className="text-xs bg-gray-100 px-2 py-1 rounded"
                            >
                              {size}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}