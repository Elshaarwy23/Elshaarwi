import React, { useState, useEffect } from 'react';
import { Play, CheckCircle, Package, Eye, XCircle } from 'lucide-react';

interface ProductionItemProps {
  name: string;
  icon: string;
  productCount: number;
  endTime: number | null;
  duration: number;
  onStart: () => void;
  onCollect: () => void;
  startCondition: boolean;
  startText: string;
  cost?: { item: string, amount: number };
}

const ProductionItem: React.FC<ProductionItemProps> = ({
  name,
  icon,
  productCount,
  endTime,
  duration,
  onStart,
  onCollect,
  startCondition,
  startText,
  cost,
}) => {
  const [remainingTime, setRemainingTime] = useState(0);

  useEffect(() => {
    if (endTime) {
      const updateTimer = () => {
        const now = Date.now();
        const remaining = Math.max(0, endTime - now);
        setRemainingTime(remaining);
      };
      updateTimer();
      const interval = setInterval(updateTimer, 1000);
      return () => clearInterval(interval);
    } else {
      setRemainingTime(0);
    }
  }, [endTime]);

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const isProducing = endTime !== null && remainingTime > 0;
  const isReadyToCollect = endTime !== null && remainingTime === 0;

  const renderButton = () => {
    if (isReadyToCollect) {
      return (
        <button
          onClick={onCollect}
          className="px-4 py-2 rounded-lg font-bold flex items-center gap-2 bg-green-500 text-white hover:bg-green-600"
        >
          <Package size={16} />
          جمع
        </button>
      );
    }
    if (isProducing) {
      return (
        <button
          disabled
          className="px-4 py-2 rounded-lg font-bold flex items-center gap-2 bg-gray-300 text-gray-500"
        >
          {formatTime(remainingTime)}
        </button>
      );
    }
    return (
      <button
        onClick={onStart}
        disabled={!startCondition}
        className={`px-4 py-2 rounded-lg font-bold flex items-center gap-2 ${
          !startCondition
            ? 'bg-gray-300 text-gray-500'
            : 'bg-blue-500 text-white hover:bg-blue-600'
        }`}
      >
        <Eye size={16} />
        ابدأ
      </button>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="text-3xl">{icon}</div>
          <div>
            <div className="font-bold">{name}</div>
            <div className="text-sm text-gray-600">المخزون: {productCount}</div>
          </div>
        </div>
        {renderButton()}
      </div>
      <div className="text-xs text-gray-500 text-center mt-2 px-2">
        {!isProducing && !isReadyToCollect && !startCondition && cost ? (
            <div className="flex items-center justify-center gap-1 text-red-500 font-semibold">
                <XCircle size={14} />
                <span>تحتاج إلى {cost.amount} {cost.item}</span>
            </div>
        ) : (
            <span>{startText}</span>
        )}
      </div>
    </div>
  );
};

export default ProductionItem;
