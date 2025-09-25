import React, { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { Gift, Eye, Clock } from 'lucide-react';
import AdBanner from './AdBanner';
import InterstitialAd from './InterstitialAd';

const Rewards: React.FC = () => {
  const { state, dispatch } = useApp();
  const { user } = state;
  const [timeUntilReward, setTimeUntilReward] = useState(0);
  const [showInterstitial, setShowInterstitial] = useState(false);

  useEffect(() => {
    const checkRewardTime = () => {
      if (!user) return;
      
      const now = Date.now();
      const timeSinceLastReward = now - user.lastRewardTime;
      const twoHours = 2 * 60 * 60 * 1000;
      
      if (timeSinceLastReward >= twoHours) {
        setTimeUntilReward(0);
      } else {
        setTimeUntilReward(twoHours - timeSinceLastReward);
      }
    };

    checkRewardTime();
    const interval = setInterval(checkRewardTime, 1000);
    return () => clearInterval(interval);
  }, [user]);

  const formatTime = (ms: number) => {
    const hours = Math.floor(ms / (60 * 60 * 1000));
    const minutes = Math.floor((ms % (60 * 60 * 1000)) / (60 * 1000));
    const seconds = Math.floor((ms % (60 * 1000)) / 1000);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const claimReward = () => {
    if (timeUntilReward > 0) return;
    setShowInterstitial(true);
  };

  const handleAdClose = () => {
    setShowInterstitial(false);
    dispatch({ 
      type: 'UPDATE_USER', 
      updates: { 
        coins: user!.coins + 200,
        lastRewardTime: Date.now()
      }
    });
    alert('تهانينا! حصلت على 200 عملة! 🎉');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 p-4">
      <div className="max-w-md mx-auto">
        {/* إعلان بانر علوي */}
        <AdBanner 
          adSlot="3691470258"
          className="mb-4 bg-white rounded-lg p-2 shadow-sm"
          style={{ minHeight: '100px' }}
        />

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-center mb-4">🎁 المكافآت اليومية</h2>
          <div className="text-center">
            <div className="text-4xl mb-4">💎</div>
            <div className="text-lg font-bold">مكافأة كل ساعتين</div>
            <div className="text-sm text-gray-600">200 عملة مجانية</div>
          </div>
        </div>

        {/* إعلان بانر متوسط */}
        <AdBanner 
          adSlot="1472583690"
          adFormat="rectangle"
          className="mb-4 bg-white rounded-lg p-2 shadow-sm"
          style={{ minHeight: '250px' }}
        />

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="text-center">
            {timeUntilReward > 0 ? (
              <div>
                <Clock size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-bold mb-2">الوقت المتبقي للمكافأة القادمة</h3>
                <div className="text-3xl font-bold text-blue-600 mb-4">
                  {formatTime(timeUntilReward)}
                </div>
                <button
                  disabled
                  className="px-6 py-3 bg-gray-300 text-gray-500 rounded-lg font-bold cursor-not-allowed"
                >
                  انتظر...
                </button>
              </div>
            ) : (
              <div>
                <Gift size={48} className="mx-auto text-green-500 mb-4" />
                <h3 className="text-lg font-bold mb-2">مكافأتك جاهزة!</h3>
                <div className="text-3xl font-bold text-green-600 mb-4">200 عملة</div>
                <button
                  onClick={claimReward}
                  className="px-6 py-3 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition-colors flex items-center gap-2 mx-auto"
                >
                  <Eye size={20} />
                  شاهد الإعلان واحصل على المكافأة
                </button>
              </div>
            )}
          </div>
        </div>

        {/* إعلان بانر بين العناصر */}
        <AdBanner 
          adSlot="5836914702"
          adFormat="horizontal"
          className="mb-4 bg-white rounded-lg p-2 shadow-sm"
          style={{ minHeight: '90px' }}
        />

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 className="text-lg font-bold mb-4">📊 إحصائيات المكافآت</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-purple-100 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">200</div>
              <div className="text-sm text-gray-600">عملة لكل مكافأة</div>
            </div>
            <div className="text-center p-4 bg-blue-100 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">12</div>
              <div className="text-sm text-gray-600">مكافأة يومياً (كحد أقصى)</div>
            </div>
          </div>
          <div className="mt-4 text-center text-sm text-gray-600">
            يمكنك الحصول على 2,400 عملة يومياً من المكافآت
          </div>
        </div>

        <div className="mt-6 bg-yellow-100 border border-yellow-300 rounded-xl p-4 mb-4">
          <div className="text-center">
            <div className="text-xl mb-2">💡</div>
            <h4 className="font-bold mb-2">نصيحة</h4>
            <p className="text-sm text-gray-700">
              لا تنس العودة كل ساعتين للحصول على مكافأتك المجانية!
            </p>
          </div>
        </div>

        {/* إعلان بانر سفلي */}
        <AdBanner 
          adSlot="7025836914"
          adFormat="rectangle"
          className="bg-white rounded-lg p-2 shadow-sm"
          style={{ minHeight: '250px' }}
        />
      </div>

      <InterstitialAd 
        show={showInterstitial}
        onClose={handleAdClose}
        duration={15}
      />
    </div>
  );
};

export default Rewards;
