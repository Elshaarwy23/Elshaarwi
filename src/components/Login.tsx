import React, { useState } from 'react';
import { useApp, User as UserType } from '../contexts/AppContext';
import { User, Phone, Lock, UserPlus, LogIn, Mail, Gift } from 'lucide-react';
import { faker } from '@faker-js/faker';
import AdBanner from './AdBanner';

const Login: React.FC = () => {
  const { state, dispatch } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    referralCode: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const foundUser = state.users.find(u => u.username === formData.username);
      if (foundUser) {
        if (foundUser.isBanned) {
          setError('هذا الحساب محظور.');
          return;
        }
        dispatch({ type: 'LOGIN', user: foundUser });
      } else {
        setError('اسم المستخدم أو كلمة المرور غير صحيحة.');
      }
    } else {
      if (formData.password !== formData.confirmPassword) {
        setError('كلمة المرور غير متطابقة');
        return;
      }
      if (state.users.some(u => u.username === formData.username)) {
        setError('اسم المستخدم موجود بالفعل.');
        return;
      }
      if (state.users.some(u => u.email === formData.email)) {
        setError('البريد الإلكتروني موجود بالفعل.');
        return;
      }

      const newUser: UserType = {
        id: faker.string.uuid(),
        username: formData.username,
        email: formData.email,
        phone: formData.phone,
        coins: 0, // يبدأ بصفر ويحصل على مكافأة الدعوة إذا وجدت
        eggs: 0,
        chicks: 0,
        chickens: 0,
        lastRewardTime: 0,
        withdrawals: [],
        isBanned: false,
        joinDate: Date.now(),
        eggProductionEndTime: null,
        chickProductionEndTime: null,
        chickenProductionEndTime: null,
        cows: 0,
        sheep: 0,
        beehives: 0,
        milk: 0,
        wool: 0,
        honey: 0,
        cowProductionEndTime: null,
        sheepProductionEndTime: null,
        beehiveProductionEndTime: null,
      };

      dispatch({ type: 'REGISTER', user: newUser, referralCode: formData.referralCode });
    }
  };

  const handleAdminLogin = () => {
    const adminEmail = prompt('ادخل الإيميل:');
    const adminPassword = prompt('ادخل كلمة المرور:');
    
    if (adminEmail === 'admin@moneyfarm.com' && adminPassword === 'admin123') {
      dispatch({ type: 'ADMIN_LOGIN' });
    } else {
      alert('بيانات خاطئة');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🥚</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Money Farm</h1>
            <p className="text-gray-600">مزرعة الأموال</p>
          </div>
          
          {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-4 text-right" role="alert">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <User className="absolute right-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="اسم المستخدم"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-right"
                required
              />
            </div>

            {!isLogin && (
              <>
                <div className="relative">
                  <Mail className="absolute right-3 top-3 text-gray-400" size={20} />
                  <input
                    type="email"
                    placeholder="البريد الإلكتروني"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-right"
                    required
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute right-3 top-3 text-gray-400" size={20} />
                  <input
                    type="tel"
                    placeholder="رقم الهاتف"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-right"
                    required
                  />
                </div>
              </>
            )}

            <div className="relative">
              <Lock className="absolute right-3 top-3 text-gray-400" size={20} />
              <input
                type="password"
                placeholder="كلمة المرور"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-right"
                required
              />
            </div>

            {!isLogin && (
              <>
                <div className="relative">
                  <Lock className="absolute right-3 top-3 text-gray-400" size={20} />
                  <input
                    type="password"
                    placeholder="تأكيد كلمة المرور"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-right"
                    required
                  />
                </div>
                <div className="relative">
                  <Gift className="absolute right-3 top-3 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="كود الدعوة (اختياري)"
                    value={formData.referralCode}
                    onChange={(e) => setFormData({ ...formData, referralCode: e.target.value.toUpperCase() })}
                    className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-right"
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
            >
              {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
              {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
              className="text-green-500 hover:text-green-600 font-medium"
            >
              {isLogin ? 'ليس لديك حساب؟ أنشئ حساباً جديداً' : 'لديك حساب؟ سجل دخولك'}
            </button>
          </div>

          <div className="mt-4 text-center">
            <button
              onClick={handleAdminLogin}
              className="text-xs text-gray-400 hover:text-gray-600"
            >
              دخول الإدارة
            </button>
          </div>
        </div>

        <div className="mt-4">
          <AdBanner 
            adSlot="9988776655"
            adFormat="auto"
            className="bg-white rounded-lg p-2 shadow-sm"
            style={{ minHeight: '100px' }}
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
