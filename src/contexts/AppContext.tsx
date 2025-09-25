import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { faker } from '@faker-js/faker';

// --- Interfaces ---
interface Withdrawal {
  id: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected';
  date: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  phone: string;
  coins: number;
  isBanned: boolean;
  joinDate: number;
  referredBy?: string;
  lastRewardTime: number;
  withdrawals: Withdrawal[];

  // Production Line: Eggs -> Chicks -> Chickens
  eggs: number;
  chicks: number;
  chickens: number;
  eggProductionEndTime: number | null;
  chickProductionEndTime: number | null;
  chickenProductionEndTime: number | null;

  // New Animals & Products
  cows: number;
  sheep: number;
  beehives: number;
  milk: number;
  wool: number;
  honey: number;
  cowProductionEndTime: number | null;
  sheepProductionEndTime: number | null;
  beehiveProductionEndTime: number | null;
}

export interface WithdrawalRequest {
  id: string;
  userId: string;
  username: string;
  email: string;
  phone: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected';
  date: number;
}

interface AppState {
  user: User | null;
  isLoggedIn: boolean;
  currentPage: string;
  isAdmin: boolean;
  users: User[];
  withdrawalRequests: WithdrawalRequest[];
}

// --- Actions ---
type AppAction =
  | { type: 'SET_STATE'; state: AppState }
  | { type: 'LOGIN'; user: User }
  | { type: 'LOGOUT' }
  | { type: 'REGISTER'; user: User; referralCode?: string }
  | { type: 'UPDATE_USER'; updates: Partial<User> }
  | { type: 'SET_PAGE'; page: string }
  | { type: 'ADMIN_LOGIN' }
  | { type: 'ADD_WITHDRAWAL_REQUEST'; request: Omit<WithdrawalRequest, 'id' | 'username' | 'email'> }
  | { type: 'UPDATE_WITHDRAWAL_STATUS'; requestId: string; status: 'approved' | 'rejected' }
  | { type: 'BAN_USER'; userId: string }
  | { type: 'UNBAN_USER'; userId: string };

// --- Initial State ---
const initialState: AppState = {
  user: null,
  isLoggedIn: false,
  currentPage: 'login',
  isAdmin: false,
  users: [],
  withdrawalRequests: []
};

// --- Reducer ---
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.user, isLoggedIn: true, currentPage: 'farm' };
    case 'LOGOUT':
      // Preserve users and withdrawal requests on logout
      return { ...initialState, users: state.users, withdrawalRequests: state.withdrawalRequests };
    case 'REGISTER': {
      let newUser = action.user;
      let updatedUsers = [...state.users];
      
      if (action.referralCode) {
        const referrer = updatedUsers.find(u => `MF${u.id.substring(0, 8).toUpperCase()}` === action.referralCode.toUpperCase());
        if (referrer) {
          newUser = { ...newUser, coins: newUser.coins + 500, referredBy: referrer.id }; // New user gets 500
          const updatedReferrer = { ...referrer, coins: referrer.coins + 1000 }; // Referrer gets 1000
          updatedUsers = updatedUsers.map(u => u.id === referrer.id ? updatedReferrer : u);
        }
      }
      
      updatedUsers.push(newUser);
      
      return {
        ...state,
        users: updatedUsers,
        user: newUser,
        isLoggedIn: true,
        currentPage: 'farm'
      };
    }
    case 'UPDATE_USER': {
      if (!state.user) return state;
      const updatedUser = { ...state.user, ...action.updates };
      return {
        ...state,
        user: updatedUser,
        users: state.users.map(u => u.id === updatedUser.id ? updatedUser : u)
      };
    }
    case 'SET_PAGE':
      return { ...state, currentPage: action.page };
    case 'ADMIN_LOGIN':
      return { ...state, isAdmin: true, currentPage: 'admin' };
    case 'SET_STATE':
      return action.state;
    case 'ADD_WITHDRAWAL_REQUEST': {
      if (!state.user) return state;
      const newRequest: WithdrawalRequest = {
        ...action.request,
        id: faker.string.uuid(),
        username: state.user.username,
        email: state.user.email,
      };
      return { ...state, withdrawalRequests: [...state.withdrawalRequests, newRequest] };
    }
    case 'UPDATE_WITHDRAWAL_STATUS': {
        const updatedRequests = state.withdrawalRequests.map(req =>
            req.id === action.requestId ? { ...req, status: action.status } : req
        );

        // If approved, find the user and update their withdrawal history
        const request = state.withdrawalRequests.find(req => req.id === action.requestId);
        if (request && action.status === 'approved') {
            const updatedUsers = state.users.map(u => {
                if (u.id === request.userId) {
                    const updatedWithdrawals = u.withdrawals.map(w => 
                        w.date === request.date ? { ...w, status: 'approved' } : w
                    );
                    return { ...u, withdrawals: updatedWithdrawals };
                }
                return u;
            });
            return { ...state, withdrawalRequests: updatedRequests, users: updatedUsers };
        }
        // If rejected, refund coins to user
        if (request && action.status === 'rejected') {
            const updatedUsers = state.users.map(u => {
                if (u.id === request.userId) {
                    const updatedWithdrawals = u.withdrawals.map(w => 
                        w.date === request.date ? { ...w, status: 'rejected' } : w
                    );
                    return { ...u, coins: u.coins + request.amount, withdrawals: updatedWithdrawals };
                }
                return u;
            });
            return { ...state, withdrawalRequests: updatedRequests, users: updatedUsers };
        }

        return { ...state, withdrawalRequests: updatedRequests };
    }
    case 'BAN_USER':
      return {
        ...state,
        users: state.users.map(u => u.id === action.userId ? { ...u, isBanned: true } : u)
      };
    case 'UNBAN_USER':
      return {
        ...state,
        users: state.users.map(u => u.id === action.userId ? { ...u, isBanned: false } : u)
      };
    default:
      return state;
  }
};

// --- Context and Provider ---
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const savedData = localStorage.getItem('moneyFarmState');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        // Ensure loaded state has all fields to avoid errors after updates
        const validatedState = { ...initialState, ...parsedData };
        dispatch({ type: 'SET_STATE', state: validatedState });
      } catch (error) {
        console.error("Failed to parse state from localStorage", error);
        localStorage.removeItem('moneyFarmState');
      }
    }
  }, []);

  useEffect(() => {
    // Avoid saving the initial empty state
    if (state.users.length > 0 || state.isLoggedIn || state.isAdmin) {
      localStorage.setItem('moneyFarmState', JSON.stringify(state));
    }
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
