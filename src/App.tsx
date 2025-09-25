import React from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import Login from './components/Login';
import Farm from './components/Farm';
import Market from './components/Market';
import Shop from './components/Shop';
import Withdraw from './components/Withdraw';
import Rewards from './components/Rewards';
import Settings from './components/Settings';
import Admin from './components/Admin';
import Navigation from './components/Navigation';
import Referral from './components/Referral';
import Games from './components/Games'; // استيراد المكون الجديد

const AppContent: React.FC = () => {
  const { state } = useApp();
  const { isLoggedIn, currentPage, isAdmin } = state;

  if (!isLoggedIn && !isAdmin) {
    return <Login />;
  }

  if (isAdmin && currentPage === 'admin') {
    return <Admin />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'farm':
        return <Farm />;
      case 'market':
        return <Market />;
      case 'shop':
        return <Shop />;
      case 'games': // إضافة حالة لصفحة الألعاب
        return <Games />;
      case 'withdraw':
        return <Withdraw />;
      case 'rewards':
        return <Rewards />;
      case 'settings':
        return <Settings />;
      case 'referral':
        return <Referral />;
      default:
        return <Farm />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      {renderPage()}
      <Navigation />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
