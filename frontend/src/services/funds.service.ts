import { api } from './api';
import type { FundDetails, Classement, Fund, FundsResponse } from '@/types';

export const fundsService = {
  // Récupérer les détails d'un fonds
  getById: (id: number) =>
    api.get<FundDetails>(`/api/valLiq/${id}`),

  // Rechercher des fonds
  search: () =>
    api.get<FundsResponse>('/api/searchFunds'),

  // Recherche avec filtres
  searchWithFilters: (params: {
    pays?: string;
    societe?: string;
    categorie?: string;
  }) => {
    const query = new URLSearchParams();
    if (params.pays) query.append('pays', params.pays);
    if (params.societe) query.append('societe', params.societe);
    if (params.categorie) query.append('categorie', params.categorie);
    return api.get<FundsResponse>(`/api/searchFunds?${query.toString()}`);
  },

  // Liste OPCVM (pour la page de recherche)
  listOpcvm: () =>
    api.post<any>('/api/listeopcvm', {}),

  // Liste OPCVM avec filtres
  listOpcvmWithFilters: (query: string, pays: string, societe: string) =>
    api.post<any>(
      `/api/listeopcvm?query=${query}&selectedpays=${pays}&selectedsociete=${societe}`,
      {},
    ),

  // Récupérer les pays
  getPays: () =>
    api.get<any>('/api/getPays'),

  // Récupérer les sociétés de recherche
  getSocietes: () =>
    api.get<any>('/api/getsocieterecherche'),

  // Classement quartile
  getClassement: (id: number) =>
    api.get<Classement>(`/api/classementquartilemysql/${id}`),

  // Performances catégorie annuelle
  getPerformanceCategorie: (id: number) =>
    api.get(`/api/performancescategorie/fond/${id}`),

  // Dates disponibles
  getAvailableDates: (id: number) =>
    api.get<{ data: string[] }>(`/api/getdateavailable/${id}`),

  // Historique VL
  getHistorique: (id: number, startDate?: string, endDate?: string) => {
    let endpoint = `/api/historique/${id}`;
    if (startDate && endDate) {
      endpoint += `?startDate=${startDate}&endDate=${endDate}`;
    }
    return api.get(endpoint);
  },

  // Export VL
  exportVL: (id: number, startDate: string, endDate: string) =>
    api.get(`/api/exportvl/${id}?startDate=${startDate}&endDate=${endDate}`),

  // Meilleurs fonds
  getMeilleursFonds: (limit: number = 10) =>
    api.get<{ data: Fund[] }>(`/api/meilleursfonds?limit=${limit}`),

  // Fonds par pays
  getByPays: (paysId: number) =>
    api.get<FundsResponse>(`/api/fonds/pays/${paysId}`),

  // Fonds par société de gestion
  getBySociete: (societeId: number) =>
    api.get<FundsResponse>(`/api/fonds/societe/${societeId}`),

  // Export vers Excel
  exportToExcel: (id: number, startDate: string, endDate: string) =>
    api.get<any[]>(`/api/exportToExcel?id=${id}&formattedDate=${startDate}&formattedDate1=${endDate}`),

  // Liste des sociétés de gestion
  listSocietes: () =>
    api.post<any>('/api/listesociete', {}),

  // Liste sociétés avec filtres
  listSocietesWithFilters: (query: string, pays: string) =>
    api.post<any>(
      `/api/listesociete?query=${query}&selectedpays=${pays}`,
      {},
    ),

  // Liste tous les pays avec statistiques
  getPaysAll: () =>
    api.get<any>('/api/getPaysall'),

  // Récupérer les détails d'une société de gestion par son nom
  getSocieteByName: (name: string, devise?: string) => {
    const query = devise ? `?query=${devise}` : '';
    return api.get<any>(`/api/getSocietebyidfisrt/${name}${query}`);
  },
};
