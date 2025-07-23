import React, { useState } from 'react';
import { Tag, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { coupons } from '../../data/products';
import toast from 'react-hot-toast';

export default function CouponCode() {
  const { state, dispatch, cartSubtotal } = useApp();
  const [couponCode, setCouponCode] = useState('');
  const [isApplying, setIsApplying] = useState(false);

  const applyCoupon = () => {
    if (!couponCode.trim()) return;
    
    setIsApplying(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const coupon = coupons.find(c => 
        c.code.toLowerCase() === couponCode.toLowerCase() && 
        c.active &&
        new Date(c.expiryDate) > new Date()
      );
      
      if (!coupon) {
        toast.error('Invalid or expired coupon code');
        setIsApplying(false);
        return;
      }
      
      if (cartSubtotal < coupon.minAmount) {
        toast.error(`Minimum order amount of $${coupon.minAmount} required for this coupon`);
        setIsApplying(false);
        return;
      }
      
      dispatch({ type: 'APPLY_COUPON', payload: coupon });
      toast.success(`Coupon applied! ${coupon.description}`);
      setCouponCode('');
      setIsApplying(false);
    }, 1000);
  };

  const removeCoupon = () => {
    dispatch({ type: 'REMOVE_COUPON' });
    toast.success('Coupon removed');
  };

  return (
    <div className="space-y-3">
      {state.appliedCoupon ? (
        <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <Tag className="w-4 h-4 text-green-600" />
            <div>
              <span className="text-sm font-medium text-green-800">
                {state.appliedCoupon.code}
              </span>
              <p className="text-xs text-green-600">{state.appliedCoupon.description}</p>
            </div>
          </div>
          <button
            onClick={removeCoupon}
            className="text-green-600 hover:text-green-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="flex space-x-2">
          <div className="flex-1">
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
              placeholder="Enter coupon code"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              onKeyPress={(e) => e.key === 'Enter' && applyCoupon()}
            />
          </div>
          <button
            onClick={applyCoupon}
            disabled={!couponCode.trim() || isApplying}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isApplying ? 'Applying...' : 'Apply'}
          </button>
        </div>
      )}
      
      {/* Available Coupons Hint */}
      {!state.appliedCoupon && (
        <div className="text-xs text-gray-500">
          <p className="mb-1">Available coupons:</p>
          <div className="space-y-1">
            {coupons.filter(c => c.active).map(coupon => (
              <button
                key={coupon.code}
                onClick={() => setCouponCode(coupon.code)}
                className="block text-blue-600 hover:text-blue-800 transition-colors"
              >
                {coupon.code} - {coupon.description}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}