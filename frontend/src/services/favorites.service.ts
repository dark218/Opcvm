import { api } from './api';
import type { Fund } from '@/types';

export const favoritesService = {
  // Récupérer les favoris d'un utilisateur
  getByUser: (userId: number) =>
    api.get<{ data: Fund[] }>(`/api/favoritesdata/${userId}`),

  // Ajouter aux favoris
  add: (fundId: number, userId: number) =>
    api.post('/api/favorites/add', {
      fund_id: fundId,
      user_id: userId
    }),

  // Retirer des favoris
  remove: (fundId: number, userId: number) =>
    api.get(`/api/favorites/remove/${fundId}/${userId}`),

  // Vérifier si un fonds est en favori
  check: (fundId: number, userId: number) =>
    api.get<{ isFavorite: boolean }>(`/api/favorites/check/${fundId}/${userId}`),
};
