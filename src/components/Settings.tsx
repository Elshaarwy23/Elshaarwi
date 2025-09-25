import React from 'react';
import { useApp } from '../contexts/AppContext';
import { User, Phone, LogOut, Mail, Download, Users, Gift, CreditCard } from 'lucide-react';
import AdBanner from './AdBanner';

const Settings: React.FC = () => {
  const { state, dispatch } = useApp();
  const { user } = state;

  const handleLogout = () => {
    if (confirm('هل تريد تسجيل الخروج؟')) {
      dispatch({ type: 'LOGOUT' });
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 p-4">
      <div className="max-w-md mx-auto space-y-6">
        <AdBanner adSlot="4455667788" className="mb-4" />

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-center mb-4">⚙️ الإعدادات</h2>
          <div className="text-center">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <User size={40} className="text-white" />
            </div>
            <h3 className="text-xl font-bold">{user.username}</h3>
            <p className="text-gray-600">{user.email}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold mb-4">🔐 معلومات الحساب</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <User className="text-gray-400" size={20} />
              <div>
                <div className="text-sm text-gray-600">اسم المستخدم</div>
                <div className="font-bold">{user.username}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Mail className="text-gray-400" size={20} />
              <div>
                <div className="text-sm text-gray-600">البريد الإلكتروني</div>
                <div className="font-bold">{user.email}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Phone className="text-gray-400" size={20} />
              <div>
                <div className="text-sm text-gray-600">رقم الهاتف</div>
                <div className="font-bold">{user.phone}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold mb-4">🔗 أقسام أخرى</h3>
          <div className="space-y-3">
             <button
              onClick={() => dispatch({ type: 'SET_PAGE', page: 'rewards' })}
              className="w-full flex items-center justify-start gap-3 p-4 bg-gray-50 rounded-lg text-right hover:bg-gray-100 transition-colors"
            >
              <Gift className="text-yellow-500" size={20} />
              <span className="font-bold">المكافآت اليومية</span>
            </button>
             <button
              onClick={() => dispatch({ type: 'SET_PAGE', page: 'withdraw' })}
              className="w-full flex items-center justify-start gap-3 p-4 bg-gray-50 rounded-lg text-right hover:bg-gray-100 transition-colors"
            >
              <CreditCard className="text-green-500" size={20} />
              <span className="font-bold">سحب الأموال</span>
            </button>
            <button
              onClick={() => dispatch({ type: 'SET_PAGE', page: 'referral' })}
              className="w-full flex items-center justify-start gap-3 p-4 bg-gray-50 rounded-lg text-right hover:bg-gray-100 transition-colors"
            >
              <Users className="text-purple-500" size={20} />
              <span className="font-bold">دعوة الأصدقاء</span>
            </button>
            <a
              href="https://www.appcreator24.com/app3756061-kjra3s"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-start gap-3 p-4 bg-gray-50 rounded-lg text-right hover:bg-gray-100 transition-colors"
            >
              <Download className="text-blue-500" size={20} />
              <span className="font-bold">تحميل التطبيق</span>
            </a>
          </div>
        </div>
        
        <AdBanner adSlot="5566778899" adFormat="rectangle" />

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold mb-4">⚙️ إجراءات الحساب</h3>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition-colors"
          >
            <LogOut size={20} />
            تسجيل الخروج
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
