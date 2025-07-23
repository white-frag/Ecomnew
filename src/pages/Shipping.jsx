import React from 'react';
import { Truck, Clock, MapPin, Package, Shield, Globe } from 'lucide-react';

export default function Shipping() {
  const shippingOptions = [
    {
      name: 'Standard Shipping',
      price: 'Free on orders $50+',
      time: '3-5 business days',
      description: 'Our most popular shipping option with reliable delivery.',
      icon: Truck,
      color: 'blue'
    },
    {
      name: 'Express Shipping',
      price: '$9.99',
      time: '1-2 business days',
      description: 'Fast delivery for when you need it quickly.',
      icon: Clock,
      color: 'green'
    },
    {
      name: 'Overnight Shipping',
      price: '$19.99',
      time: 'Next business day',
      description: 'Get your order the next business day.',
      icon: Package,
      color: 'purple'
    }
  ];

  const internationalRates = [
    { region: 'Canada', price: '$15.99', time: '5-7 business days' },
    { region: 'Europe', price: '$25.99', time: '7-10 business days' },
    { region: 'Asia Pacific', price: '$29.99', time: '8-12 business days' },
    { region: 'Rest of World', price: '$35.99', time: '10-15 business days' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shipping Information</h1>
          <p className="text-xl text-gray-600">Fast, reliable delivery to your door</p>
        </div>

        {/* Domestic Shipping Options */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Domestic Shipping (US)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {shippingOptions.map((option) => {
              const Icon = option.icon;
              return (
                <div key={option.name} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className={`bg-${option.color}-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className={`w-8 h-8 text-${option.color}-600`} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 text-center mb-2">{option.name}</h3>
                  <p className="text-2xl font-bold text-center mb-2 text-blue-600">{option.price}</p>
                  <p className="text-lg text-center mb-4 text-gray-600">{option.time}</p>
                  <p className="text-gray-600 text-center">{option.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* International Shipping */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <Globe className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">International Shipping</h2>
            <p className="text-gray-600">We ship worldwide with competitive rates</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Region</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Shipping Cost</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Delivery Time</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {internationalRates.map((rate) => (
                    <tr key={rate.region}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{rate.region}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{rate.price}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{rate.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Shipping Policies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="w-8 h-8 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900">Shipping Guarantee</h3>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <span>All orders are insured against loss or damage</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <span>Tracking information provided for all shipments</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <span>Signature confirmation available upon request</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <span>Secure packaging to prevent damage</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex items-center space-x-3 mb-6">
              <MapPin className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">Shipping Restrictions</h3>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>We ship to all 50 US states and territories</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>PO Box and APO/FPO addresses accepted</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>Some items may have shipping restrictions</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>International orders may be subject to customs fees</span>
              </li>
            </ul>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Shipping FAQ</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">When will my order ship?</h4>
              <p className="text-gray-600 mb-4">Orders placed before 2 PM EST Monday-Friday ship the same day. Weekend orders ship on the next business day.</p>
              
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Can I change my shipping address?</h4>
              <p className="text-gray-600">You can change your shipping address within 1 hour of placing your order by contacting customer service.</p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Do you ship to military addresses?</h4>
              <p className="text-gray-600 mb-4">Yes, we ship to APO/FPO addresses using USPS. Delivery times may vary for military addresses.</p>
              
              <h4 className="text-lg font-semibold text-gray-900 mb-2">What if my package is damaged?</h4>
              <p className="text-gray-600">Contact us immediately if your package arrives damaged. We'll arrange for a replacement or refund.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
