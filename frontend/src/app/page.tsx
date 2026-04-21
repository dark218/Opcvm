'use client';

import Link from 'next/link';
import { Fragment, useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Header from './Header';

// Données des services
const services = [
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

// Données des actualités/presse
const pressItems = [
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

export default function Home() {
    const router = useRouter();
    const [userConnected, setUserConnected] = useState<number | null>(null);
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [isVideoPlaying, setIsVideoPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const storedIsLoggedIn = localStorage.getItem('isLoggedIn');
        const userId = localStorage.getItem('userId');

        if (storedIsLoggedIn === 'true' && userId !== null) {
            setIsLoggedIn(true);
            setUserConnected(parseInt(userId, 10));
        }
    }, []);

    const handleGetStarted = () => {
        if (userConnected !== null) {
            router.push(`/panel/portefeuille/home?id=${userConnected}`);
        } else {
            router.push('/panel/societegestionpanel/login');
        }
    };

    const toggleVideo = () => {
        if (videoRef.current) {
            if (isVideoPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsVideoPlaying(!isVideoPlaying);
        }
    };

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    return (
        <Fragment>
            <Header />

            <main className="min-h-screen bg-[#faf9f7]">
                {/* ============================================
                    SECTION 1: HERO avec VIDEO
                    🟣 VIOLET = Zone Vidéo
                ============================================ */}
                <section className="pt-20 pb-16 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
                    {/* Titre principal */}
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-center text-[#1a1a2e] mb-12 leading-tight">
                        La finance africaine,<br />
                        simplifiée et accessible
                    </h1>

                    {/* 🟣 ZONE VIDÉO - Conteneur avec dégradé */}
                    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#e8e4df] to-[#ede4f7] p-1">
                        <div className="relative rounded-3xl overflow-hidden bg-[#f5f3f0]">
                            {/*
                                🟣 VIDÉO HERO
                                Remplacez src par votre vidéo: /videos/hero.mp4
                                En attendant, utilise une image de fond
                            */}
                            <div className="aspect-video relative">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="/images/new/accueilafri.jfif"
                                    alt="Fundafrique - Finance Africaine"
                                    className="w-full h-full object-cover"
                                />
                                {/* Overlay dégradé */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

                                {/* Contrôles vidéo (style Mercury) */}
                                <div className="absolute bottom-4 left-4 flex gap-2">
                                    <button
                                        onClick={toggleVideo}
                                        className="w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition-colors"
                                    >
                                        {isVideoPlaying ? '⏸️' : '▶️'}
                                    </button>
                                    <button
                                        onClick={toggleMute}
                                        className="w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition-colors"
                                    >
                                        {isMuted ? '🔇' : '🔊'}
                                    </button>
                                </div>

                                {/* Logo en bas à droite */}
                                <div className="absolute bottom-4 right-4 flex items-center gap-2 text-[#1a1a2e]">
                                    <span className="text-3xl">⚙️</span>
                                    <span className="font-semibold text-2xl">FUNDAFRIQUE</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bandeau disclaimer */}
                    <div className="mt-6 mx-auto max-w-4xl">
                        <p className="text-center text-sm md:text-base text-gray-500 bg-[#1a1a2e] text-white py-3 px-6 rounded-full">
                            Fundafrique est une plateforme fintech. Services financiers fournis par nos partenaires agréés.
                        </p>
                    </div>
                </section>

                {/* ============================================
                    SECTION 2: À PROPOS - "Simplifying the complex"
                    🟠 ORANGE = Zone Image
                    🔵 BLEU = Zone Texte
                ============================================ */}
                <section className="py-24 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-center text-[#1a1a2e] mb-20">
                        Simplifier la finance africaine
                    </h2>

                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        {/* 🟠 IMAGE - Colonne gauche */}
                        <div className="rounded-2xl overflow-hidden shadow-lg">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/images/new/globestats.jpeg"
                                alt="Dashboard Fundafrique"
                                className="w-full h-auto object-cover"
                            />
                        </div>

                        {/* 🔵 TEXTE - Colonne droite */}
                        <div className="space-y-8">
                            <h3 className="text-3xl md:text-4xl font-semibold text-[#1a1a2e]">
                                Parce que l&apos;investissement devrait être simple
                            </h3>
                            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                                L&apos;argent circule dans chaque décision que prennent les investisseurs africains.
                                C&apos;est pourquoi Fundafrique a été créé avec l&apos;idée de rendre l&apos;investissement
                                en OPCVM plus accessible et plus performant.
                            </p>
                            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                                Nous avons passé des années à transformer l&apos;expérience d&apos;investissement,
                                la faisant passer d&apos;un obstacle à un catalyseur de croissance pour nos clients.
                            </p>
                            <button
                                onClick={handleGetStarted}
                                className="mt-6 px-8 py-4 bg-[#1a1a2e] text-white text-lg rounded-full hover:bg-[#2d2d4a] transition-colors"
                            >
                                Commencer maintenant
                            </button>
                        </div>
                    </div>
                </section>

                {/* ============================================
                    SECTION 3: SERVICES - "One product, many uses"
                    🟠 ORANGE = Zone Illustration/Schéma
                    🔵 BLEU = Zone Texte
                ============================================ */}
                <section className="py-24 px-4 md:px-8 lg:px-16 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
                            {/* 🔵 TEXTE - Colonne gauche */}
                            <div className="space-y-8">
                                <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a2e]">
                                    Une plateforme complète,<br />
                                    de multiples solutions
                                </h2>
                                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                                    Nous ne nous sommes pas arrêtés à la simple analyse de fonds.
                                    Avec Fundafrique, la gestion d&apos;actifs devient le centre névralgique
                                    de vos opérations financières en Afrique.
                                </p>
                                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                                    La source de vérité pour vos investissements, où vous pouvez facilement
                                    comparer les fonds, suivre les performances, et optimiser votre portefeuille.
                                    Le tout depuis une seule interface.
                                </p>
                            </div>

                            {/* 🟠 ILLUSTRATION - Colonne droite (Schéma type Venn) */}
                            <div className="bg-gradient-to-br from-[#f5f3f0] to-[#ede4f7] rounded-3xl p-10">
                                <div className="relative aspect-square flex items-center justify-center">
                                    {/* Cercles interconnectés style Mercury */}
                                    <div className="relative w-full h-full">
                                        {/* Centre */}
                                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-2 border-[#1a1a2e]/20 flex items-center justify-center">
                                            <span className="text-lg font-medium text-[#1a1a2e]">OPCVM</span>
                                        </div>
                                        {/* Satellites */}
                                        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-center">
                                            <span className="text-sm text-gray-500">01</span>
                                            <p className="text-base md:text-lg font-medium">Analyse</p>
                                        </div>
                                        <div className="absolute top-1/4 right-4 text-center">
                                            <span className="text-sm text-gray-500">02</span>
                                            <p className="text-base md:text-lg font-medium">Conseil</p>
                                        </div>
                                        <div className="absolute bottom-1/4 right-4 text-center">
                                            <span className="text-sm text-gray-500">03</span>
                                            <p className="text-base md:text-lg font-medium">Tech</p>
                                        </div>
                                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center">
                                            <span className="text-sm text-gray-500">04</span>
                                            <p className="text-base md:text-lg font-medium">Distribution</p>
                                        </div>
                                        <div className="absolute bottom-1/4 left-4 text-center">
                                            <span className="text-sm text-gray-500">05</span>
                                            <p className="text-base md:text-lg font-medium">Conformité</p>
                                        </div>
                                        <div className="absolute top-1/4 left-4 text-center">
                                            <span className="text-sm text-gray-500">06</span>
                                            <p className="text-base md:text-lg font-medium">Portefeuille</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-center text-base text-gray-500 mt-4">Figure A - Écosystème Fundafrique</p>
                            </div>
                        </div>

                        {/* Grille des services */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {services.map((service) => (
                                <div
                                    key={service.id}
                                    className="bg-[#e8e4df]/30 rounded-2xl p-8 hover:bg-[#e8e4df]/50 transition-colors cursor-pointer"
                                >
                                    <span className="text-4xl mb-6 block">{service.icon}</span>
                                    <h3 className="text-xl md:text-2xl font-semibold text-[#1a1a2e] mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600 text-base md:text-lg">
                                        {service.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ============================================
                    SECTION 4: PRESSE / ACTUALITÉS
                    ⬜ GRIS = Cartes
                    🟢 VERT = Boutons CTA
                ============================================ */}
                <section className="py-24 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-center text-[#1a1a2e] mb-20">
                        Fundafrique dans l&apos;actualité
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {pressItems.map((item, index) => (
                            <div
                                key={index}
                                className="bg-[#e8e4df]/40 rounded-2xl p-8 flex flex-col justify-between min-h-[300px]"
                            >
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-semibold text-[#1a1a2e] mb-2">
                                        {item.source}
                                    </h3>
                                    <h4 className="text-xl md:text-2xl font-medium text-[#1a1a2e] mb-6">
                                        {item.title}
                                    </h4>
                                    <p className="text-gray-600 text-base md:text-lg italic">
                                        &ldquo;{item.quote}&rdquo;
                                    </p>
                                </div>
                                {/* 🟢 BOUTON CTA */}
                                <a
                                    href={item.link}
                                    className="mt-6 inline-flex items-center gap-2 text-base md:text-lg font-medium text-[#1a1a2e] hover:text-[#6366f1] transition-colors"
                                >
                                    Lire l&apos;article
                                    <span>↗</span>
                                </a>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ============================================
                    SECTION 5: ÉQUIPE / TECHNOLOGIES
                    🟠 ORANGE = Grille d'images
                    🟣 VIOLET = Vidéo
                ============================================ */}
                <section className="py-24 px-4 md:px-8 lg:px-16 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-center text-[#1a1a2e] mb-20">
                            Une équipe tournée vers l&apos;innovation
                        </h2>

                        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
                            {/* 🟠 GRILLE D'IMAGES - Colonne gauche */}
                            <div className="grid grid-cols-3 gap-4">
                                <div className="rounded-xl overflow-hidden">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src="/images/new/robot2.jfif" alt="Robot Advisor" className="w-full h-40 object-cover" />
                                </div>
                                <div className="rounded-xl overflow-hidden">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src="/images/new/KYC.jfif" alt="KYC Digital" className="w-full h-40 object-cover" />
                                </div>
                                <div className="rounded-xl overflow-hidden bg-[#6366f1]/20 flex items-center justify-center">
                                    <span className="text-5xl">🌍</span>
                                </div>
                                <div className="rounded-xl overflow-hidden bg-[#e8e4df]">
                                    {/* 🟣 Emplacement pour mini vidéo */}
                                    <div className="w-full h-40 flex items-center justify-center">
                                        <span className="text-4xl">▶️</span>
                                    </div>
                                </div>
                                <div className="rounded-xl overflow-hidden">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src="/images/new/globestats.jpeg" alt="Stats" className="w-full h-40 object-cover" />
                                </div>
                                <div className="rounded-xl overflow-hidden">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src="/images/new/opc.jfif" alt="OPCVM" className="w-full h-40 object-cover" />
                                </div>
                            </div>

                            {/* 🔵 TEXTE - Colonne droite */}
                            <div className="space-y-8">
                                <h3 className="text-3xl md:text-4xl font-semibold text-[#1a1a2e]">
                                    Mettre nos valeurs en pratique
                                </h3>
                                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                                    Notre équipe est encouragée à questionner les processus,
                                    exprimer ses opinions et poursuivre l&apos;excellence.
                                    Depuis le début, nous cultivons une culture d&apos;innovation
                                    et de collaboration.
                                </p>
                                {/* 🟢 BOUTON */}
                                <button
                                    onClick={() => router.push('/contact')}
                                    className="px-8 py-4 border-2 border-[#1a1a2e] text-[#1a1a2e] text-lg rounded-full hover:bg-[#1a1a2e] hover:text-white transition-colors"
                                >
                                    Rejoindre l&apos;équipe
                                </button>
                            </div>
                        </div>

                        {/* Section Culture */}
                        <div className="grid md:grid-cols-2 gap-16 items-center">
                            {/* 🔵 TEXTE */}
                            <div className="space-y-8 order-2 md:order-1">
                                <h3 className="text-3xl md:text-4xl font-semibold text-[#1a1a2e]">
                                    Notre vision pour l&apos;Afrique
                                </h3>
                                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                                    L&apos;avenir de la finance est numérique et nous sommes en première ligne.
                                    Notre Robot Advisor optimise la gestion financière avec l&apos;IA,
                                    notre KYC digitalisé réduit le temps d&apos;onboarding,
                                    et notre blockchain redéfinit les transactions.
                                </p>
                                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                                    Notre mission est de dynamiser le marché africain en introduisant
                                    de nouvelles stratégies et en établissant des normes plus élevées.
                                </p>
                            </div>

                            {/* 🟠 IMAGE */}
                            <div className="rounded-2xl overflow-hidden order-1 md:order-2">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="/images/new/decision.jpeg"
                                    alt="Vision Fundafrique"
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* ============================================
                    SECTION 6: CONTACT
                    ⬜ GRIS = Cartes
                    🟢 VERT = Boutons
                ============================================ */}
                <section className="py-24 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-center text-[#1a1a2e] mb-6">
                        Nous contacter
                    </h2>
                    <p className="text-center text-lg md:text-xl text-gray-600 mb-16">
                        Nous sommes toujours heureux d&apos;échanger avec vous.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Carte Contact général */}
                        <div className="bg-[#e8e4df]/40 rounded-2xl p-10">
                            <h3 className="text-2xl md:text-3xl font-semibold text-[#1a1a2e] mb-4">
                                Dites-nous bonjour
                            </h3>
                            <p className="text-gray-600 text-base md:text-lg mb-8">
                                Envoyez-nous vos questions, commentaires ou suggestions.
                            </p>
                            {/* 🟢 BOUTON */}
                            <a
                                href="mailto:Contact@Wealthtechinnovations.Com"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full text-base md:text-lg font-medium text-[#1a1a2e] hover:bg-[#1a1a2e] hover:text-white transition-colors border border-[#1a1a2e]/20"
                            >
                                Nous écrire
                            </a>
                        </div>

                        {/* Carte Partenariats */}
                        <div className="bg-[#e8e4df]/40 rounded-2xl p-10">
                            <h3 className="text-2xl md:text-3xl font-semibold text-[#1a1a2e] mb-4">
                                Partenariats
                            </h3>
                            <p className="text-gray-600 text-base md:text-lg mb-8">
                                Contactez notre équipe commerciale pour explorer les opportunités.
                            </p>
                            {/* 🟢 BOUTON */}
                            <a
                                href="tel:+22525210061"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full text-base md:text-lg font-medium text-[#1a1a2e] hover:bg-[#1a1a2e] hover:text-white transition-colors border border-[#1a1a2e]/20"
                            >
                                Nous appeler
                            </a>
                        </div>
                    </div>

                    {/* Informations de contact */}
                    <div className="mt-16 text-center space-y-3 text-gray-500 text-base md:text-lg">
                        <p>📍 Abidjan, Cocody, Riviera Palmeraie - Immeuble Gold Africa, Côte d&apos;Ivoire</p>
                        <p>📞 (+225) 25 21 00 61 21</p>
                        <p>✉️ Contact@Wealthtechinnovations.Com</p>
                    </div>
                </section>

                {/* ============================================
                    FOOTER
                ============================================ */}
                <footer className="py-8 px-4 border-t border-gray-200">
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-2">
                            <span className="text-xl">⚙️</span>
                            <span className="font-semibold">FUNDAFRIQUE</span>
                        </div>
                        <p className="text-sm text-gray-500">
                            © 2024 Fundafrique. Tous droits réservés.
                        </p>
                        <div className="flex gap-4 text-sm text-gray-600">
                            <Link href="/accueil" className="hover:text-[#1a1a2e]">Accueil</Link>
                            <Link href="/Opcvm/questionnaire" className="hover:text-[#1a1a2e]">Questionnaire</Link>
                            <Link href="/Fundmanager/recherche" className="hover:text-[#1a1a2e]">Fonds</Link>
                            <Link href="/contact" className="hover:text-[#1a1a2e]">Contact</Link>
                        </div>
                    </div>
                </footer>
            </main>
        </Fragment>
    );
}
