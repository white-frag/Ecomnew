import React from 'react';
import { Shield, CheckCircle, Clock, FileText, Phone, Mail } from 'lucide-react';

export default function Warranty() {
  const warrantyTypes = [
    {
      name: 'Standard Warranty',
      duration: '1 Year',
      coverage: 'Manufacturing defects and material failures',
      icon: Shield,
      color: 'blue',
      features: [
        'Free repair or replacement',
        'Covers manufacturing defects',
        'No additional cost',
        'Valid from purchase date'
      ]
    },
    {
      name: 'Extended Warranty',
      duration: '2-3 Years',
      coverage: 'Comprehensive protection including accidental damage',
      icon: CheckCircle,
      color: 'green',
      features: [
        'Accidental damage coverage',
        'Extended protection period',
        'Priority customer service',
        'Available for purchase'
      ]
    }
  ];

  const claimSteps = [
    {
      step: 1,
      title: 'Contact Support',
      description: 'Reach out to our customer service team with your order number and issue description.'
    },
    {
      step: 2,
      title: 'Provide Documentation',
      description: 'Submit photos of the defect and your original purchase receipt.'
    },
    {
      step: 3,
      title: 'Evaluation',
      description: 'Our team will evaluate your claim and determine the best solution.'
    },
    {
      step: 4,
      title: 'Resolution',
      description: 'Receive your replacement, repair, or refund based on our evaluation.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Shield className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Warranty</h1>
          <p className="text-xl text-gray-600">Your purchase is protected with our comprehensive warranty program</p>
        </div>

        {/* Warranty Types */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Warranty Options</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {warrantyTypes.map((warranty) => {
              const Icon = warranty.icon;
              return (
                <div key={warranty.name} className="bg-white rounded-lg shadow-md p-8">
                  <div className={`bg-${warranty.color}-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6`}>
                    <Icon className={`w-8 h-8 text-${warranty.color}-600`} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">{warranty.name}</h3>
                  <p className="text-xl text-center mb-4 text-blue-600 font-semibold">{warranty.duration}</p>
                  <p className="text-gray-600 text-center mb-6">{warranty.coverage}</p>
                  
                  <ul className="space-y-3">
                    {warranty.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* What's Covered */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">What's Covered</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 text-center mb-3">Manufacturing Defects</h3>
              <p className="text-gray-600 text-center">Defects in materials or workmanship that affect product functionality.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 text-center mb-3">Component Failure</h3>
              <p className="text-gray-600 text-center">Failure of electronic components or mechanical parts under normal use.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 text-center mb-3">Performance Issues</h3>
              <p className="text-gray-600 text-center">Products that don't perform as specified or advertised.</p>
            </div>
          </div>
        </div>

        {/* Warranty Claim Process */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">How to File a Warranty Claim</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {claimSteps.map((step) => (
              <div key={step.step} className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Need Help with Your Warranty?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Call Us</h3>
              <p className="text-2xl font-bold text-blue-600 mb-2">1-800-ECOSHOP</p>
              <p className="text-gray-600">Monday - Friday: 9 AM - 8 PM EST</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Email Us</h3>
              <p className="text-xl font-semibold text-green-600 mb-2">warranty@ecoshop.com</p>
              <p className="text-gray-600">Response within 24 hours</p>
            </div>
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="mt-16 bg-gray-100 rounded-lg p-8">
          <div className="flex items-center space-x-3 mb-6">
            <FileText className="w-8 h-8 text-gray-600" />
            <h3 className="text-2xl font-bold text-gray-900">Warranty Terms & Conditions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-700">
            <div>
              <h4 className="font-semibold mb-2">Warranty Period</h4>
              <p className="mb-4">Warranty begins from the date of purchase and varies by product category. Electronics typically have a 1-year warranty, while accessories may have a 6-month warranty.</p>
              
              <h4 className="font-semibold mb-2">Proof of Purchase</h4>
              <p>Original receipt or order confirmation is required for all warranty claims. Digital receipts are accepted.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Exclusions</h4>
              <p className="mb-4">Warranty does not cover damage from misuse, accidents, normal wear and tear, or unauthorized modifications.</p>
              
              <h4 className="font-semibold mb-2">Remedy</h4>
              <p>At our discretion, we will repair, replace, or refund defective products. Replacement products may be new or refurbished.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
