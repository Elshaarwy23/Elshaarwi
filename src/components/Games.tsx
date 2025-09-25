import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Coins, Gamepad2, ArrowUp, ArrowDown, Check, X } from 'lucide-react';
import AdBanner from './AdBanner';

const cardMap: { [key: number]: string } = {
  1: 'A', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7', 8: '8', 9: '9', 10: '10', 11: 'J', 12: 'Q', 13: 'K'
};

const Card: React.FC<{ value: number | null }> = ({ value }) => (
  <div className="w-24 h-36 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center text-4xl font-bold shadow-lg">
    {value ? cardMap[value] : '?'}
  </div>
);

const Games: React.FC = () => {
  const { state, dispatch } = useApp();
  const { user } = state;
  const [betAmount, setBetAmount] = useState('100');
  const [gamePhase, setGamePhase] = useState<'betting' | 'playing' | 'result'>('betting');
  const [firstCard, setFirstCard] = useState<number | null>(null);
  const [secondCard, setSecondCard] = useState<number | null>(null);
  const [result, setResult] = useState<'win' | 'lose' | 'push' | null>(null);
  const [error, setError] = useState('');

  if (!user) return null;

  const placeBet = () => {
    const amount = parseInt(betAmount);
    if (isNaN(amount) || amount < 100) {
      setError('الحد الأدنى للرهان هو 100 عملة.');
      return;
    }
    if (amount > 100000) {
      setError('الحد الأقصى للرهان هو 100,000 عملة.');
      return;
    }
    if (amount > user.coins) {
      setError('ليس لديك عملات كافية لهذا الرهان.');
      return;
    }

    setError('');
    dispatch({ type: 'UPDATE_USER', updates: { coins: user.coins - amount } });
    setFirstCard(Math.floor(Math.random() * 13) + 1);
    setSecondCard(null);
    setResult(null);
    setGamePhase('playing');
  };

  const handleGuess = (guess: 'higher' | 'lower') => {
    const newSecondCard = Math.floor(Math.random() * 13) + 1;
    setSecondCard(newSecondCard);

    let outcome: 'win' | 'lose' | 'push';

    if (newSecondCard > firstCard!) {
      outcome = guess === 'higher' ? 'win' : 'lose';
    } else if (newSecondCard < firstCard!) {
      outcome = guess === 'lower' ? 'win' : 'lose';
    } else {
      outcome = 'push';
    }

    setResult(outcome);
    const amount = parseInt(betAmount);

    if (outcome === 'win') {
      dispatch({ type: 'UPDATE_USER', updates: { coins: user.coins + (amount * 2) } });
    } else if (outcome === 'push') {
      dispatch({ type: 'UPDATE_USER', updates: { coins: user.coins + amount } });
    }
    // On loss, coins are already deducted.

    setGamePhase('result');
    setTimeout(() => {
      setGamePhase('betting');
      setFirstCard(null);
      setSecondCard(null);
    }, 3000);
  };

  const getResultUI = () => {
    if (!result) return null;
    const amount = parseInt(betAmount);
    switch (result) {
      case 'win':
        return <div className="text-2xl font-bold text-green-500">🎉 ربحت {amount * 2} عملة! 🎉</div>;
      case 'lose':
        return <div className="text-2xl font-bold text-red-500">😥 خسرت {amount} عملة 😥</div>;
      case 'push':
        return <div className="text-2xl font-bold text-gray-500">🤝 تعادل! 🤝</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-indigo-100 p-4">
      <div className="max-w-md mx-auto space-y-6">
        <AdBanner adSlot="6677889900" />
        
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <h2 className="text-2xl font-bold mb-2 flex items-center justify-center gap-2"><Gamepad2 /> الألعاب</h2>
          <p className="text-gray-600">جرب حظك واربح عملات إضافية!</p>
          <div className="mt-4 bg-yellow-100 p-3 rounded-lg inline-block">
            <span className="font-bold">رصيدك: {user.coins.toLocaleString()} 💰</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4 text-center">لعبة أعلى أم أقل؟</h3>
          
          <div className="flex justify-center items-center gap-4 my-6">
            <Card value={firstCard} />
            <div className="text-3xl font-bold text-gray-400">vs</div>
            <Card value={secondCard} />
          </div>

          <div className="h-20 flex items-center justify-center text-center">
            {gamePhase === 'result' && getResultUI()}
            {gamePhase === 'playing' && <div className="text-lg font-semibold text-blue-600">هل البطاقة التالية أعلى أم أقل من {cardMap[firstCard!]}؟</div>}
          </div>

          {gamePhase === 'betting' && (
            <div className="space-y-4">
              {error && <div className="text-red-500 text-center font-semibold">{error}</div>}
              <div className="relative">
                <Coins className="absolute right-3 top-3 text-gray-400" size={20} />
                <input
                  type="number"
                  placeholder="أدخل مبلغ الرهان"
                  value={betAmount}
                  onChange={(e) => setBetAmount(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-right"
                />
              </div>
              <button
                onClick={placeBet}
                className="w-full bg-purple-500 text-white py-3 rounded-lg font-bold hover:bg-purple-600 transition-colors flex items-center justify-center gap-2"
              >
                <Gamepad2 size={20} />
                راهن الآن
              </button>
              <div className="text-xs text-gray-500 text-center">الحد الأدنى: 100 | الحد الأقصى: 100,000</div>
            </div>
          )}

          {gamePhase === 'playing' && (
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleGuess('higher')}
                className="bg-green-500 text-white py-4 rounded-lg font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-2 text-lg"
              >
                <ArrowUp />
                أعلى
              </button>
              <button
                onClick={() => handleGuess('lower')}
                className="bg-red-500 text-white py-4 rounded-lg font-bold hover:bg-red-600 transition-colors flex items-center justify-center gap-2 text-lg"
              >
                <ArrowDown />
                أقل
              </button>
            </div>
          )}
        </div>
        
        <AdBanner adSlot="7788990011" adFormat="rectangle" />
      </div>
    </div>
  );
};

export default Games;
