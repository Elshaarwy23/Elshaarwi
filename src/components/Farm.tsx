import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import AdBanner from './AdBanner';
import InterstitialAd from './InterstitialAd';
import ProductionItem from './ProductionItem';

const Farm: React.FC = () => {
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

  const startProduction = (updates: Partial<typeof user>) => {
    showAd(() => {
      dispatch({ type: 'UPDATE_USER', updates });
    });
  };

  const collectProduct = (updates: Partial<typeof user>) => {
    dispatch({ type: 'UPDATE_USER', updates });
  };

  if (!user) return null;

  const productionLines = [
    {
      type: 'egg',
      name: 'البيض',
      icon: '🥚',
      productCount: user.eggs,
      cost: null,
      duration: 5 * 60 * 1000,
      endTime: user.eggProductionEndTime,
      onStart: () => startProduction({ eggProductionEndTime: Date.now() + 5 * 60 * 1000 }),
      onCollect: () => collectProduct({ eggs: user.eggs + 10, eggProductionEndTime: null }),
      startCondition: true,
      startText: "احصل على 10 بيضات كل 5 دقائق (مشاهدة إعلان)",
    },
    {
      type: 'chick',
      name: 'الكتاكيت',
      icon: '🐥',
      productCount: user.chicks,
      cost: { item: 'بيضات', amount: 10 },
      duration: 10 * 60 * 1000,
      endTime: user.chickProductionEndTime,
      onStart: () => startProduction({ eggs: user.eggs - 10, chickProductionEndTime: Date.now() + 10 * 60 * 1000 }),
      onCollect: () => collectProduct({ chicks: user.chicks + 5, chickProductionEndTime: null }),
      startCondition: user.eggs >= 10,
      startText: "حوّل 10 بيضات إلى 5 كتاكيت (10 دقائق + إعلان)",
    },
    {
      type: 'chicken',
      name: 'الفراخ',
      icon: '🐔',
      productCount: user.chickens,
      cost: { item: 'كتاكيت', amount: 5 },
      duration: 15 * 60 * 1000,
      endTime: user.chickenProductionEndTime,
      onStart: () => startProduction({ chicks: user.chicks - 5, chickenProductionEndTime: Date.now() + 15 * 60 * 1000 }),
      onCollect: () => collectProduct({ chickens: user.chickens + 1, chickenProductionEndTime: null }),
      startCondition: user.chicks >= 5,
      startText: "حوّل 5 كتاكيت إلى فرخة (15 دقيقة + إعلان)",
    },
    {
      type: 'milk',
      name: 'الحليب',
      icon: '🥛',
      productCount: user.milk,
      cost: null,
      duration: 12 * 60 * 60 * 1000,
      endTime: user.cowProductionEndTime,
      onStart: () => startProduction({ cowProductionEndTime: Date.now() + 12 * 60 * 60 * 1000 }),
      onCollect: () => collectProduct({ milk: user.milk + (10 * user.cows), cowProductionEndTime: null }),
      startCondition: user.cows > 0,
      startText: `احصل على 10 حليب لكل بقرة (12 ساعة)`,
    },
    {
      type: 'wool',
      name: 'الصوف',
      icon: '🧶',
      productCount: user.wool,
      cost: null,
      duration: 8 * 60 * 60 * 1000,
      endTime: user.sheepProductionEndTime,
      onStart: () => startProduction({ sheepProductionEndTime: Date.now() + 8 * 60 * 60 * 1000 }),
      onCollect: () => collectProduct({ wool: user.wool + (5 * user.sheep), sheepProductionEndTime: null }),
      startCondition: user.sheep > 0,
      startText: `احصل على 5 صوف لكل خروف (8 ساعات)`,
    },
    {
      type: 'honey',
      name: 'العسل',
      icon: '🍯',
      productCount: user.honey,
      cost: null,
      duration: 24 * 60 * 60 * 1000,
      endTime: user.beehiveProductionEndTime,
      onStart: () => startProduction({ beehiveProductionEndTime: Date.now() + 24 * 60 * 60 * 1000 }),
      onCollect: () => collectProduct({ honey: user.honey + (1 * user.beehives), beehiveProductionEndTime: null }),
      startCondition: user.beehives > 0,
      startText: `احصل على 1 عسل لكل خلية (24 ساعة)`,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 p-4">
      <div className="max-w-md mx-auto">
        <AdBanner adSlot="1234567890" className="mb-6" />

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-center mb-4">🏆 {user.username}</h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-yellow-100 p-3 rounded-lg">
              <div className="text-2xl">💰</div>
              <div className="font-bold text-sm">{user.coins.toLocaleString()}</div>
              <div className="text-xs text-gray-600">عملة</div>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <div className="text-2xl">🐔</div>
              <div className="font-bold text-sm">{user.chickens}</div>
              <div className="text-xs text-gray-600">فراخ</div>
            </div>
             <div className="bg-purple-100 p-3 rounded-lg">
              <div className="text-2xl">🐄</div>
              <div className="font-bold text-sm">{user.cows + user.sheep + user.beehives}</div>
              <div className="text-xs text-gray-600">حيوانات</div>
            </div>
          </div>
        </div>

        <AdBanner adSlot="2345678901" adFormat="rectangle" className="mb-6" />

        <div className="space-y-6">
          {productionLines.map(line => (
            (line.cost === null || user[line.type === 'milk' ? 'cows' : line.type === 'wool' ? 'sheep' : 'beehives'] > 0 || line.type === 'egg' || line.type === 'chick' || line.type === 'chicken') &&
            <ProductionItem
              key={line.type}
              name={line.name}
              icon={line.icon}
              productCount={line.productCount}
              endTime={line.endTime}
              duration={line.duration}
              onStart={line.onStart}
              onCollect={line.onCollect}
              startCondition={line.startCondition}
              startText={line.startText}
              cost={line.cost}
            />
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

export default Farm;
