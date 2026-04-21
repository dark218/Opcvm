// Types de base pour les fonds
export interface Fund {
  value: number | string;
  name: string;
  nom_fond: string;
  description: string;
  code_ISIN: string;
  nom: string;
  pays: string;
}

export interface FundDetails {
  data: {
    // Infos de base
    libelle_fond: string;
    code_ISIN: string;
    classification: string;
    societe_gestion: string;
    pays: string;

    // Valeurs
    lastValue: number;
    lastDate: string;
    symboledevise: string;
    lastdatepreviousmonth: string;

    // Catégories
    categorie_libelle: string;
    categorie_national: string;
    categorie_regional: string;
    categorie_globale: string;

    // Gestionnaire
    nom_gerant: string;
    societesiteweb: string;

    // Régulateur
    regulateur: string;
    sitewebregulateur: string;
    nomdelabourse: string;
    URLdelabourse: string;

    // Frais
    frais_souscription: number;
    frais_rachat: number;
    frais_gestion: number;
    frais_entree: number;
    frais_sortie: number;
    minimum_investissement: number;

    // Structure
    periodicite: string;
    affectation: string;
    structure_fond: string;
    type_investissement: string;

    // Indice
    libelle_indice: string;
    ID_indice: number;
    indice_benchmark: string;

    // Performances
    performances: {
      data: {
        perfVeille: number;
        perf3Moisactif_net: number;
        perf4Semaines: number;
        perf1erJanvier: number;
        perf1An: number;
        perf3Ans: number;
        perf5Ans: number;
        perf8Ans: number;
        perf10Ans: number;
        perfAnnualisee: number;
        adaptValues1: number[];
        performancesCategorie: unknown;
      };
    };

    // Ratios 3 ans
    ratios3a: {
      data: {
        volatility: number;
        ratioSharpe: number;
        maxDrawdown: number;
        betaBaiss: number;
        VAR95: number;
        info: number;
        perfAnnualisee: number;
        calmar: number;
        sortino: number;
        omega: number;
        dsr: number;
        beta: number;
        trackingError: number;
        UpCaptureRatio: number;
        DownCaptureRatio: number;
        betaHaussier: number;
      };
    };

    // Autres
    multipliedValues: number[][];
    funds: Fund[];
    meilleursFonds: unknown;
    performancesCategorie: unknown;
  };
}

export interface Classement {
  data: {
    classementType1: {
      rank3Mois: number;
      rank3Moistotal: number;
      rank6Mois: number;
      rank6Moistotal: number;
      rank1erJanvier: number;
      rank1erJanviertotal: number;
      rank1An: number;
      rank1Antotal: number;
      rank3Ans: number;
      rank3Anstotal: number;
      rank5Ans: number;
      rank5Anstotal: number;
      // Ratios
      rankvolatilite: number;
      rankpertemax: number;
      rankinfo: number;
      rankdsr: number;
      rankomega: number;
      ranksharpe: number;
      rankcalamar: number;
      rankvar95: number;
      rankbetabaissier: number;
      ranksortino: number;
      // Totaux ratios
      rankvolatilitetotal: number;
      rankpertemaxtotal: number;
      rankinfototal: number;
      rankdsrtotal: number;
      rankomegatotal: number;
      ranksharpetotal: number;
      rankcalamartotal: number;
      rankvar95total: number;
      rankbetabaissiertotal: number;
      ranksortinototal: number;
    };
    classementType2: {
      rank3Mois: number;
      rank3Moistotal: number;
      rank6Mois: number;
      rank6Moistotal: number;
      rank1erJanvier: number;
      rank1erJanviertotal: number;
      rank1An: number;
      rank1Antotal: number;
      rank3Ans: number;
      rank3Anstotal: number;
      rank5Ans: number;
      rank5Anstotal: number;
    };
  };
}

export interface Pays {
  id: number;
  nom: string;
  value: string;
}

export interface Societe {
  id: number;
  nom: string;
  name: string;
}

export interface FundsResponse {
  code: number;
  data: {
    pays: Pays[];
    funds: Fund[];
    paysOptions: Pays[];
    societes: Societe[];
  };
}

export interface PaysResponse {
  code: number;
  data: {
    paysOptions: Pays[];
  };
}

export interface SocieteResponse {
  code: number;
  data: {
    societes: Societe[];
  };
}

// Types pour les options de select
export interface SelectOption {
  value: string | number;
  label: string;
}

export interface FundSelectOption {
  value: number;
  label: string;
  name?: string;
}

// Types pour les graphiques
export interface GraphDataPoint {
  name: string;
  y: number;
  InRef?: number;
}

// Types pour les classements avec données mensuelles
export interface ClassementType1Extended {
  rank3Mois: number;
  rank3Moistotal: number;
  rank6Mois: number;
  rank6Moistotal: number;
  rank1erJanvier: number;
  rank1erJanviertotal: number;
  rank1An: number;
  rank1Antotal: number;
  rank3Ans: number;
  rank3Anstotal: number;
  rank5Ans: number;
  rank5Anstotal: number;
  // Classements mensuels
  rank3Moism: number;
  rank3Moistotalm: number;
  rank6Moism: number;
  rank6Moistotalm: number;
  rank1erJanvierm: number;
  rank1erJanviertotalm: number;
  rank1Anm: number;
  rank1Antotalm: number;
  rank3Ansm: number;
  rank3Anstotalm: number;
  rank5Ansm: number;
  rank5Anstotalm: number;
  // Ratios
  rankvolatilite: number;
  rankvolatilitetotal: number;
  rankpertemax: number;
  rankpertemaxtotal: number;
  rankinfo: number;
  rankinfototal: number;
  rankdsr: number;
  rankdsrtotal: number;
  rankomega: number;
  rankomegatotal: number;
  ranksharpe: number;
  ranksharpetotal: number;
  rankcalamar: number;
  rankcalamartotal: number;
  rankvar95: number;
  rankvar95total: number;
  rankbetabaissier: number;
  rankbetabaissiertotal: number;
  ranksortino: number;
  ranksortinototal: number;
}

export interface ClassementType2Extended {
  rank3Mois: number;
  rank3Moistotal: number;
  rank6Mois: number;
  rank6Moistotal: number;
  rank1erJanvier: number;
  rank1erJanviertotal: number;
  rank1An: number;
  rank1Antotal: number;
  rank3Ans: number;
  rank3Anstotal: number;
  rank5Ans: number;
  rank5Anstotal: number;
  rank3Moism: number;
  rank3Moistotalm: number;
  rank6Moism: number;
  rank6Moistotalm: number;
  rank1erJanvierm: number;
  rank1erJanviertotalm: number;
  rank1Anm: number;
  rank1Antotalm: number;
  rank3Ansm: number;
  rank3Anstotalm: number;
  rank5Ansm: number;
  rank5Anstotalm: number;
}

export interface ClassementExtended {
  data: {
    classementType1: ClassementType1Extended;
    classementType2: ClassementType2Extended;
  };
}

// Type pour les meilleurs fonds
export interface MeilleurFond {
  id: number;
  nom_fond: string;
  volatility3an: number;
  performance_annualisee: number;
  performance_1_an: number;
  performance_3_ans: number;
  performance_ytd: number;
}

// Type pour les performances catégorie
export interface PerformanceCategorie {
  moyenne_perfveille: number;
  moyenne_perf4s: number;
  moyenne_ytd: number;
  moyenne_perf1an: number;
  moyenne_perf3ans: number;
  moyenne_perf5ans: number;
  moyenne_perf8ans: number;
  moyenne_perf10ans: number;
  moyenne_perfannu3an: number;
  moyenne_volatility3an: number;
  moyenne_ratiosharpe3an: number;
}
