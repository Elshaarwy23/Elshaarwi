import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Home, ShoppingCart, Settings, Store, Gamepad2 } from 'lucide-react';

const Navigation: React.FC = () => {
  const { state, dispatch } = useApp();
  const { currentPage } = state;

  const navItems = [
    { id: 'farm', icon: Home, label: 'المزرعة' },
    { id: 'market', icon: ShoppingCart, label: 'السوق' },
    { id: 'shop', icon: Store, label: 'المتجر' },
    { id: 'games', icon: Gamepad2, label: 'الألعاب' },
    { id: 'settings', icon: Settings, label: 'الإعدادات' }
  ];

  const setPage = (page: string) => {
    dispatch({ type: 'SET_PAGE', page });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 shadow-lg">
      <div className="max-w-md mx-auto">
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg transition-all duration-200 transform ${
                  isActive 
                    ? 'bg-blue-500 text-white scale-110' 
                    : 'text-gray-500 hover:bg-gray-100 hover:text-blue-500'
                }`}
              >
                <Icon size={22} />
                <span className="text-xs mt-1 font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Navigation;
