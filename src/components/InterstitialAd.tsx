import React, { useEffect, useState } from 'react';

interface InterstitialAdProps {
  show: boolean;
  onClose: () => void;
  duration?: number;
  skippableAfter?: number;
}

const InterstitialAd: React.FC<InterstitialAdProps> = ({ 
  show, 
  onClose, 
  duration = 30,
  skippableAfter = 20
}) => {
  const [countdown, setCountdown] = useState(duration);
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    if (show) {
      setCountdown(duration);
      setCanSkip(false);
      
      const timer = setInterval(() => {
        setCountdown(prev => {
          const newTime = prev - 1;
          if (newTime <= duration - skippableAfter) {
            setCanSkip(true);
          }
          if (newTime <= 0) {
            clearInterval(timer);
            return 0;
          }
          return newTime;
        });
      }, 1000);

      try {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (err) {
        console.log('AdSense error:', err);
      }

      return () => clearInterval(timer);
    }
  }, [show, duration, skippableAfter]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 max-w-sm w-full text-center">
        <div className="mb-4">
          <div className="text-4xl mb-2">📺</div>
          <h3 className="text-xl font-bold mb-2">مشاهدة إعلان للمتابعة</h3>
          <p className="text-gray-600 text-sm">
            شاهد الإعلان للحصول على المكافأة.
          </p>
        </div>

        <div className="my-4 min-h-[250px] flex items-center justify-center bg-gray-100 rounded-lg">
          <ins
            className="adsbygoogle"
            style={{ display: 'block', width: '300px', height: '250px' }}
            data-ad-client="ca-pub-7188543605354145"
            data-ad-slot="9876543210" // استخدم رقم تعريف وحدتك الإعلانية الصحيح
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>

        <div className="mt-4">
          <button
            onClick={onClose}
            disabled={!canSkip}
            className={`w-full px-4 py-3 rounded-lg font-bold text-white transition-colors ${
              canSkip 
                ? 'bg-green-500 hover:bg-green-600' 
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {canSkip ? 'تخطي' : `انتظر ${countdown - (duration - skippableAfter)} ثانية...`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InterstitialAd;
