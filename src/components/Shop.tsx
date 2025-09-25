import React from 'react';
import { useApp } from '../contexts/AppContext';
import { ShoppingCart } from 'lucide-react';
import AdBanner from './AdBanner';

interface Animal {
  id: 'cows' | 'sheep' | 'beehives';
  name: string;
  icon: string;
  price: number;
  description: string;
  count: number;
}

const Shop: React.FC = () => {
  const { state, dispatch } = useApp();
  const { user } = state;

  if (!user) return null;

  const animals: Animal[] = [
    {
      id: 'cows',
      name: 'بقرة',
      icon: '🐄',
      price: 50000,
      description: 'تنتج الحليب الذي يمكن بيعه بسعر مرتفع.',
      count: user.cows,
    },
    {
      id: 'sheep',
      name: 'خروف',
      icon: '🐑',
      price: 30000,
      description: 'ينتج الصوف الثمين.',
      count: user.sheep,
    },
    {
      id: 'beehives',
      name: 'خلية نحل',
      icon: '🐝',
      price: 100000,
      description: 'تنتج العسل النادر والغالي.',
      count: user.beehives,
    },
  ];

  const buyAnimal = (animal: Animal) => {
    if (user.coins < animal.price) {
      alert('ليس لديك عملات كافية!');
      return;
    }
    if (confirm(`هل تريد شراء ${animal.name} مقابل ${animal.price.toLocaleString()} عملة؟`)) {
      dispatch({
        type: 'UPDATE_USER',
        updates: {
          coins: user.coins - animal.price,
          [animal.id]: animal.count + 1,
        },
      });
      alert(`تهانينا! لقد اشتريت ${animal.name} جديدة.`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100 p-4">
      <div className="max-w-md mx-auto">
        <AdBanner adSlot="1112223334" className="mb-4" />

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 text-center">
          <h2 className="text-2xl font-bold mb-2">🏪 متجر الحيوانات</h2>
          <p className="text-gray-600">
            استثمر عملاتك في حيوانات جديدة لزيادة أرباحك!
          </p>
          <div className="mt-4 bg-yellow-100 p-3 rounded-lg inline-block">
            <span className="font-bold">رصيدك: {user.coins.toLocaleString()} 💰</span>
          </div>
        </div>

        <div className="space-y-4">
          {animals.map((animal) => (
            <div key={animal.id} className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center gap-4">
                <div className="text-5xl bg-gray-100 p-3 rounded-lg">{animal.icon}</div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold">{animal.name}</h3>
                    <span className="text-xs font-bold bg-gray-200 px-2 py-1 rounded-full">
                      لديك: {animal.count}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 my-1">{animal.description}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-bold text-green-600">{animal.price.toLocaleString()} 💰</span>
                    <button
                      onClick={() => buyAnimal(animal)}
                      disabled={user.coins < animal.price}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 disabled:bg-gray-400"
                    >
                      <ShoppingCart size={16} />
                      شراء
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
