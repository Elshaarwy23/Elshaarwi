import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { DollarSign, Eye, Package } from 'lucide-react';
import AdBanner from './AdBanner';
import InterstitialAd from './InterstitialAd';

interface SellableItem {
  id: keyof typeof user;
  name: string;
  icon: string;
  price: number;
  count: number;
}

const Market: React.FC = () => {
  const { state, dispatch } = useApp();
  const { user } = state;
  const [showInterstitial, setShowInterstitial] = useState(false);
  const [adCallback, setAdCallback] = useState<(() => void) | null>(null);

  const showAd = (callback: () => void) => {
    setAdCallback(() => callback);
    setShowInterstitial(true);
  };

  const handleAdClose = () => {
    setShowInterstitial(false);
    if (adCallback) {
      adCallback();
      setAdCallback(null);
    }
  };

  if (!user) return null;

  const sellableItems: SellableItem[] = [
    { id: 'chickens', name: 'فراخ', icon: '🐔', price: 100, count: user.chickens },
    { id: 'milk', name: 'حليب', icon: '🥛', price: 250, count: user.milk },
    { id: 'wool', name: 'صوف', icon: '🧶', price: 500, count: user.wool },
    { id: 'honey', name: 'عسل', icon: '🍯', price: 1000, count: user.honey },
  ];

  const sellItem = (item: SellableItem, quantity: number) => {
    if (item.count < quantity) return;
    
    showAd(() => {
      const earnings = item.price * quantity;
      dispatch({ 
        type: 'UPDATE_USER', 
        updates: { 
          [item.id]: item.count - quantity,
          coins: user.coins + earnings
        }
      });
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-orange-100 p-4">
      <div className="max-w-md mx-auto">
        <AdBanner adSlot="5678901234" className="mb-4" />

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-center mb-4">💰 السوق</h2>
          <p className="text-center text-gray-600">
            بع منتجاتك هنا للحصول على العملات!
          </p>
        </div>

        <div className="space-y-4">
          {sellableItems.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{item.icon}</div>
                  <div>
                    <div className="font-bold">{item.name}</div>
                    <div className="text-sm text-gray-600">المخزون: {item.count}</div>
                  </div>
                </div>
                <div className="text-right">
                    <div className="font-bold text-green-600">{item.price} 💰</div>
                    <div className="text-xs text-gray-500">للقطعة</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => sellItem(item, 1)}
                  disabled={item.count < 1}
                  className="w-full px-4 py-2 rounded-lg font-bold flex items-center justify-center gap-2 bg-green-500 text-white hover:bg-green-600 disabled:bg-gray-300"
                >
                  <Eye size={16} />
                  بيع 1
                </button>
                 <button
                  onClick={() => sellItem(item, item.count)}
                  disabled={item.count < 1}
                  className="w-full px-4 py-2 rounded-lg font-bold flex items-center justify-center gap-2 bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-300"
                >
                  <Package size={16} />
                  بيع الكل
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <InterstitialAd 
        show={showInterstitial}
        onClose={handleAdClose}
        duration={30}
        skippableAfter={20}
      />
    </div>
  );
};

export default Market;
