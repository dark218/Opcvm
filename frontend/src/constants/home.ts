// Données de la page d'accueil

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface PressItem {
  source: string;
  title: string;
  quote: string;
  link: string;
}

export const services: Service[] = [
  {
    id: 1,
    title: "Analyse et Comparaison de Fonds",
    description: "Nous offrons une analyse détaillée des OPCVM, combinant des méthodes quantitatives et qualitatives pour évaluer et comparer les fonds africains.",
    icon: "📊"
  },
  {
    id: 2,
    title: "Conseil Institutionnel",
    description: "Service dédié aux investisseurs institutionnels pour optimiser leurs stratégies de placement, incluant la due diligence et la sélection de fonds.",
    icon: "🏛️"
  },
  {
    id: 3,
    title: "Technologie Financière",
    description: "L'innovation technologique est au coeur de nos services, incluant la blockchain, les solutions KYC digitalisées et un robot advisor sophistiqué.",
    icon: "💡"
  },
  {
    id: 4,
    title: "Distribution Internationale",
    description: "Nous facilitons la distribution transfrontalière de fonds en utilisant la blockchain pour maximiser la visibilité sur les marchés mondiaux.",
    icon: "🌍"
  },
  {
    id: 5,
    title: "Conformité Réglementaire",
    description: "Notre collaboration étroite avec les régulateurs garantit que nos services sont innovants et conformes aux normes réglementaires.",
    icon: "⚖️"
  },
  {
    id: 6,
    title: "Gestion de Portefeuille",
    description: "Nos spécialistes évaluent minutieusement votre portefeuille pour identifier les opportunités d'optimisation et de diversification.",
    icon: "💼"
  }
];

export const pressItems: PressItem[] = [
  {
    source: "Finance Africaine",
    title: "Leader de l'Innovation",
    quote: "Cette plateforme redéfinit la gestion d'actifs en Afrique avec des solutions technologiques de pointe.",
    link: "#"
  },
  {
    source: "Tech Magazine",
    title: "Robot Advisor Révolutionnaire",
    quote: "Le premier robot advisor dédié aux OPCVM africains offre des recommandations personnalisées aux investisseurs.",
    link: "#"
  },
  {
    source: "Business Week",
    title: "Expansion Continentale",
    quote: "La plateforme s'étend dans 15 pays africains, démocratisant l'accès aux fonds d'investissement.",
    link: "#"
  }
];

export const contactInfo = {
  address: "Abidjan, Cocody, Riviera Palmeraie - Immeuble Gold Africa, Côte d'Ivoire",
  phone: "(+225) 25 21 00 61 21",
  email: "Contact@Wealthtechinnovations.Com"
};
