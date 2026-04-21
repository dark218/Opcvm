import { api } from './api';

export interface Transaction {
  id: number;
  fundId: number;
  type: 'buy' | 'sell';
  amount: number;
  price: number;
  date: string;
  status: 'pending' | 'completed' | 'cancelled';
}

export interface PortfolioSummary {
  totalValue: number;
  totalGain: number;
  gainPercentage: number;
  holdings: {
    fundId: number;
    fundName: string;
    quantity: number;
    currentValue: number;
    gain: number;
    gainPercentage: number;
  }[];
}

export const portfolioService = {
  // Récupérer le portefeuille d'un utilisateur
  getSummary: (userId: number) =>
    api.get<{ data: PortfolioSummary }>(`/api/portfolio/${userId}`),

  // Récupérer les transactions
  getTransactions: (userId: number, page: number = 1, limit: number = 20) =>
    api.get<{ data: Transaction[]; total: number }>(
      `/api/portfolio/${userId}/transactions?page=${page}&limit=${limit}`
    ),

  // Créer une souscription
  subscribe: (userId: number, fundId: number, amount: number) =>
    api.post('/api/portfolio/subscribe', {
      userId,
      fundId,
      amount
    }),

  // Créer un rachat
  redeem: (userId: number, fundId: number, quantity: number) =>
    api.post('/api/portfolio/redeem', {
      userId,
      fundId,
      quantity
    }),

  // Récupérer l'historique des performances
  getPerformanceHistory: (userId: number, period: '1M' | '3M' | '6M' | '1Y' | 'ALL') =>
    api.get(`/api/portfolio/${userId}/performance?period=${period}`),
};
