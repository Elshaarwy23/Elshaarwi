import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Users, CreditCard, Ban, Check, X, CheckCircle, Mail, Phone, Coins, Calendar, LogOut } from 'lucide-react';

const Admin: React.FC = () => {
  const { state, dispatch } = useApp();
  const { users, withdrawalRequests } = state;
  const [activeTab, setActiveTab] = useState('users');

  const handleLogout = () => {
    if (confirm('هل تريد تسجيل الخروج من لوحة التحكم؟')) {
      dispatch({ type: 'LOGOUT' });
    }
  };

  const handleWithdrawalAction = (requestId: string, action: 'approved' | 'rejected') => {
    dispatch({ type: 'UPDATE_WITHDRAWAL_STATUS', requestId, status: action });
    const actionText = action === 'approved' ? 'تمت الموافقة' : 'تم الرفض';
    alert(`${actionText} على طلب السحب`);
  };

  const banUser = (userId: string) => {
    if (confirm('هل تريد حظر هذا المستخدم؟')) {
      dispatch({ type: 'BAN_USER', userId });
      alert('تم حظر المستخدم');
    }
  };

  const unbanUser = (userId: string) => {
    if (confirm('هل تريد إلغاء حظر هذا المستخدم؟')) {
      dispatch({ type: 'UNBAN_USER', userId });
      alert('تم إلغاء حظر المستخدم');
    }
  };

  if (!state.isAdmin) {
    return (
      <div className="min-h-screen bg-red-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="text-6xl mb-4">🚫</div>
          <h2 className="text-2xl font-bold text-red-600 mb-2">غير مصرح</h2>
          <p className="text-gray-600">ليس لديك صلاحية للوصول لهذه الصفحة</p>
        </div>
      </div>
    );
  }

  const pendingWithdrawals = withdrawalRequests.filter(req => req.status === 'pending');
  const processedWithdrawals = withdrawalRequests.filter(req => req.status !== 'pending');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 relative">
          <button
            onClick={handleLogout}
            className="absolute top-4 left-4 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2 text-sm"
          >
            <LogOut size={16} />
            خروج
          </button>
          <h2 className="text-2xl font-bold text-center mb-4">🛡️ لوحة تحكم الإدارة</h2>
          <div className="text-center text-gray-600">
            إدارة المستخدمين وطلبات السحب
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('users')}
              className={`flex-1 py-4 px-6 font-bold flex items-center justify-center gap-2 ${
                activeTab === 'users'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Users size={20} />
              المستخدمين ({users.length})
            </button>
            <button
              onClick={() => setActiveTab('withdrawals')}
              className={`flex-1 py-4 px-6 font-bold flex items-center justify-center gap-2 ${
                activeTab === 'withdrawals'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <CreditCard size={20} />
              طلبات السحب ({pendingWithdrawals.length})
            </button>
          </div>

          <div className="p-6">
            {activeTab === 'users' && (
              <div>
                <h3 className="text-lg font-bold mb-4">👥 إدارة المستخدمين</h3>
                <div className="space-y-4">
                  {users.length > 0 ? users.map((user) => (
                    <div key={user.id} className={`border rounded-lg p-4 ${user.isBanned ? 'bg-red-50 border-red-200' : 'bg-white'}`}>
                      <div className="flex items-start justify-between flex-wrap gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-bold">{user.username}</h4>
                            {user.isBanned && (
                              <span className="px-2 py-1 bg-red-200 text-red-800 text-xs rounded-full font-bold">
                                محظور
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-gray-600 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
                            <div className="flex items-center gap-2"><Mail size={14} /> {user.email}</div>
                            <div className="flex items-center gap-2"><Phone size={14} /> {user.phone}</div>
                            <div className="flex items-center gap-2"><Coins size={14} /> {user.coins.toLocaleString()} عملة</div>
                            <div className="flex items-center gap-2"><div className="text-base">🐔</div> {user.chickens} فرخة</div>
                            <div className="flex items-center gap-2 col-span-full"><Calendar size={14} /> انضم: {new Date(user.joinDate).toLocaleDateString('ar-EG')}</div>
                          </div>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          {user.isBanned ? (
                            <button
                              onClick={() => unbanUser(user.id)}
                              className="px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2 text-sm"
                            >
                              <CheckCircle size={16} />
                              إلغاء الحظر
                            </button>
                          ) : (
                            <button
                              onClick={() => banUser(user.id)}
                              className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2 text-sm"
                            >
                              <Ban size={16} />
                              حظر
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-8 text-gray-500">
                      <div className="text-4xl mb-4">🧑‍🤝‍🧑</div>
                      <p>لا يوجد مستخدمون مسجلون بعد.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'withdrawals' && (
              <div>
                <h3 className="text-lg font-bold mb-4">💳 طلبات السحب المعلقة</h3>
                <div className="space-y-4">
                  {pendingWithdrawals.map((request) => (
                    <div key={request.id} className="border rounded-lg p-4 bg-yellow-50 border-yellow-200">
                      <div className="flex items-start justify-between flex-wrap gap-4">
                        <div className="flex-1">
                          <div className="font-bold mb-2">{request.username}</div>
                          <div className="text-sm text-gray-600 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
                            <div className="flex items-center gap-2"><Mail size={14} /> {request.email}</div>
                            <div className="flex items-center gap-2"><Phone size={14} /> {request.phone}</div>
                            <div className="flex items-center gap-2"><Coins size={14} /> {request.amount.toLocaleString()} عملة</div>
                            <div className="flex items-center gap-2 font-bold text-green-600"><div className="text-base">💵</div> {((request.amount / 100000) * 45).toFixed(2)} جنيه</div>
                            <div className="flex items-center gap-2 col-span-full"><Calendar size={14} /> {new Date(request.date).toLocaleDateString('ar-EG')}</div>
                          </div>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <button
                            onClick={() => handleWithdrawalAction(request.id, 'approved')}
                            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2"
                          >
                            <Check size={16} />
                            موافقة
                          </button>
                          <button
                            onClick={() => handleWithdrawalAction(request.id, 'rejected')}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2"
                          >
                            <X size={16} />
                            رفض
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {pendingWithdrawals.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <div className="text-4xl mb-4">📝</div>
                      <p>لا توجد طلبات سحب معلقة حالياً</p>
                    </div>
                  )}
                </div>

                {processedWithdrawals.length > 0 && (
                  <div className="mt-8">
                    <h4 className="text-lg font-bold mb-4">📋 الطلبات المعالجة</h4>
                    <div className="space-y-3">
                      {processedWithdrawals.map((request) => (
                        <div key={request.id} className="border rounded-lg p-4 bg-gray-50">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-bold">{request.username}</div>
                              <div className="text-sm text-gray-600">
                                {request.amount.toLocaleString()} عملة - {request.phone}
                              </div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                              request.status === 'approved' 
                                ? 'bg-green-200 text-green-800'
                                : 'bg-red-200 text-red-800'
                            }`}>
                              {request.status === 'approved' ? 'مقبول' : 'مرفوض'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
