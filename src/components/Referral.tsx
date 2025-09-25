import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Users, Copy, Share, Gift } from 'lucide-react';
import AdBanner from './AdBanner';

const Referral: React.FC = () => {
  const { state } = useApp();
  const { user, users } = state;

  if (!user) return null;

  // البحث عن المستخدمين الذين قاموا بالتسجيل باستخدام كود الدعوة الخاص بالمستخدم الحالي
  const referredUsers = users.filter(u => u.referredBy === user.id);

  const referralCode = `MF${user.id.substring(0, 8).toUpperCase()}`;
  const referralLink = `https://moneyfarm.app/ref/${referralCode}`;

  const copyReferralLink = () => {
    navigator.clipboard.writeText(referralLink);
    alert('تم نسخ رابط الدعوة!');
  };

  const shareReferralLink = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Money Farm - مزرعة الأموال',
        text: `انضم إلى Money Farm باستخدام كود الدعوة الخاص بي واحصل على 500 عملة هدية! ${referralCode}`,
        url: referralLink,
      });
    } else {
      copyReferralLink();
    }
  };

  const totalEarnings = referredUsers.length * 1000;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 p-4">
      <div className="max-w-md mx-auto">
        <AdBanner adSlot="1122334455" className="mb-4" />

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-center mb-4">👥 دعوة الأصدقاء</h2>
          <div className="text-center">
            <div className="text-4xl mb-4">🎯</div>
            <div className="text-lg font-bold">ادع أصدقاءك واربح معاً!</div>
            <div className="text-sm text-gray-600 mt-2">
              أنت تحصل على 1000 عملة • صديقك يحصل على 500 عملة
            </div>
          </div>
        </div>

        <AdBanner adSlot="2233445566" adFormat="rectangle" className="mb-4" />

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 className="text-lg font-bold mb-4">🔗 رابط الدعوة الخاص بك</h3>
          <div className="bg-gray-100 p-3 rounded-lg mb-4">
            <div className="text-sm text-gray-600 mb-1">كود الدعوة:</div>
            <div className="font-bold text-lg">{referralCode}</div>
          </div>
          
          <div className="bg-gray-100 p-3 rounded-lg mb-4">
            <div className="text-sm text-gray-600 mb-1">رابط الدعوة:</div>
            <div className="text-sm font-mono break-all">{referralLink}</div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={copyReferralLink}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 transition-colors"
            >
              <Copy size={16} />
              نسخ
            </button>
            <button
              onClick={shareReferralLink}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition-colors"
            >
              <Share size={16} />
              مشاركة
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 className="text-lg font-bold mb-4">📊 إحصائيات الدعوات</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-green-100 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{referredUsers.length}</div>
              <div className="text-sm text-gray-600">أصدقاء مدعوين</div>
            </div>
            <div className="text-center p-4 bg-blue-100 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{totalEarnings.toLocaleString()}</div>
              <div className="text-sm text-gray-600">إجمالي الأرباح</div>
            </div>
          </div>
        </div>

        {referredUsers.length > 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-lg font-bold mb-4">👥 الأصدقاء المدعوين</h3>
            <div className="space-y-3">
              {referredUsers.map((ref) => (
                <div key={ref.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-bold">{ref.username}</div>
                    <div className="text-sm text-gray-600">
                      انضم في {new Date(ref.joinDate).toLocaleDateString('ar-EG')}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-green-600">
                    <Gift size={16} />
                    <span className="font-bold">+1000</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6 text-center text-gray-500">
             <div className="text-4xl mb-4">🤷</div>
             <p>لم تقم بدعوة أي أصدقاء بعد.</p>
             <p className="text-sm">شارك كود الدعوة الخاص بك لتبدأ في الربح!</p>
          </div>
        )}

        <AdBanner adSlot="3344556677" adFormat="rectangle" className="mb-4" />
      </div>
    </div>
  );
};

export default Referral;
