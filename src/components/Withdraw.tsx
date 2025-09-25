import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Banknote, Phone } from 'lucide-react';
import AdBanner from './AdBanner';

const Withdraw: React.FC = () => {
  const { state, dispatch } = useApp();
  const { user } = state;
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    
    const withdrawAmount = parseInt(amount);
    if (withdrawAmount < 100000) {
      alert('الحد الأدنى للسحب 100,000 عملة');
      return;
    }

    if (user!.coins < withdrawAmount) {
      alert('ليس لديك عملات كافية');
      return;
    }

    const request = {
      userId: user!.id,
      amount: withdrawAmount,
      phone,
      status: 'pending' as const,
      date: Date.now()
    };

    dispatch({ type: 'ADD_WITHDRAWAL_REQUEST', request });
    dispatch({ 
      type: 'UPDATE_USER', 
      updates: { 
        coins: user!.coins - withdrawAmount,
        withdrawals: [...user!.withdrawals, { amount: withdrawAmount, status: 'pending', date: Date.now() }]
      }
    });

    alert('تم إرسال طلب السحب بنجاح! سيتم مراجعته قريباً');
    setPhone('');
    setAmount('');
  };

  const canWithdraw = user!.coins >= 100000;
  const egpValue = ((user!.coins / 100000) * 45).toFixed(2);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-4">
      <div className="max-w-md mx-auto">
        {/* إعلان بانر علوي */}
        <AdBanner 
          adSlot="9012345678"
          className="mb-4 bg-white rounded-lg p-2 shadow-sm"
          style={{ minHeight: '100px' }}
        />

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-center mb-4">💳 سحب الأموال</h2>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{user.coins.toLocaleString()}</div>
            <div className="text-sm text-gray-600 mb-4">عملة متاحة</div>
            <div className="text-xl font-bold text-blue-600">≈ {egpValue} جنيه</div>
          </div>
        </div>

        {/* إعلان بانر متوسط */}
        <AdBanner 
          adSlot="0123456789"
          adFormat="rectangle"
          className="mb-4 bg-white rounded-lg p-2 shadow-sm"
          style={{ minHeight: '250px' }}
        />

        {canWithdraw ? (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-lg font-bold mb-4">📱 طلب سحب جديد</h3>
            <form onSubmit={handleWithdraw} className="space-y-4">
              <div className="relative">
                <Phone className="absolute right-3 top-3 text-gray-400" size={20} />
                <input
                  type="tel"
                  placeholder="رقم الهاتف"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  required
                />
              </div>

              <div className="relative">
                <Banknote className="absolute right-3 top-3 text-gray-400" size={20} />
                <input
                  type="number"
                  placeholder="عدد العملات (الحد الأدنى 100,000)"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="100000"
                  max={user.coins}
                  className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  required
                />
              </div>

              {amount && parseInt(amount) >= 100000 && (
                <div className="bg-green-100 p-3 rounded-lg text-center">
                  <div className="text-sm text-gray-600">ستحصل على</div>
                  <div className="text-lg font-bold text-green-600">
                    {((parseInt(amount) / 100000) * 45).toFixed(2)} جنيه
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-3 rounded-lg font-bold hover:bg-blue-600 transition-colors"
              >
                إرسال طلب السحب
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="text-center text-gray-600">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-lg font-bold mb-2">غير متاح للسحب</h3>
              <p className="mb-4">تحتاج إلى 100,000 عملة على الأقل للسحب</p>
              <div className="text-sm">
                تحتاج إلى {(100000 - user.coins).toLocaleString()} عملة إضافية
              </div>
            </div>
          </div>
        )}

        {/* إعلان بانر بين العناصر */}
        <AdBanner 
          adSlot="1357902468"
          adFormat="horizontal"
          className="mb-4 bg-white rounded-lg p-2 shadow-sm"
          style={{ minHeight: '90px' }}
        />

        {user.withdrawals.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-lg font-bold mb-4">📋 طلبات السحب السابقة</h3>
            <div className="space-y-3">
              {user.withdrawals.map((withdrawal, index) => (
                <div key={index} className="border-b pb-3 last:border-b-0">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-bold">{withdrawal.amount.toLocaleString()} عملة</div>
                      <div className="text-sm text-gray-600">
                        {new Date(withdrawal.date).toLocaleDateString('ar-EG')}
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                      withdrawal.status === 'pending' ? 'bg-yellow-200 text-yellow-800' :
                      withdrawal.status === 'approved' ? 'bg-green-200 text-green-800' :
                      'bg-red-200 text-red-800'
                    }`}>
                      {withdrawal.status === 'pending' ? 'قيد المراجعة' :
                       withdrawal.status === 'approved' ? 'مقبول' : 'مرفوض'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* إعلان بانر سفلي */}
        <AdBanner 
          adSlot="2468013579"
          adFormat="rectangle"
          className="bg-white rounded-lg p-2 shadow-sm"
          style={{ minHeight: '250px' }}
        />
      </div>
    </div>
  );
};

export default Withdraw;
