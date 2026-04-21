'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '../Header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/molecules';
import { useAuth } from '@/lib/hooks';
import { cn } from '@/lib/utils';
import Image from 'next/image';

// Hero Section Component
function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: '/images/new/accueilafri.jfif',
      title: 'Conseil Institutionnel',
      description: "Bénéficiez de l'expertise du Conseil Institutionnel. Nos professionnels chevronnés fournissent des conseils stratégiques et personnalisés pour optimiser votre stratégie d'investissement.",
    },
    {
      image: '/images/new/KYC.jfif',
      title: 'Conformité KYC',
      description: 'Votre sécurité est notre priorité. Nous respectons les normes les plus élevées de la conformité Know Your Customer (KYC), assurant un environnement d\'investissement sûr et transparent.',
    },
    {
      image: '/images/new/robot2.jfif',
      title: 'Robo-Advisor',
      description: 'Explorez le monde des OPCVM géré intelligemment avec la technologie de Robo-Advisor pour des rendements optimaux.',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
		<section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 min-h-[600px]">
			{/* Animated Background */}
			<div className="absolute inset-0">
				<div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
				<div
					className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"
					style={{ animationDelay: '1s' }}
				/>
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
			</div>

			<div className="relative z-10 max-w-7xl mx-auto px-4 py-20">
				<div className="grid lg:grid-cols-2 gap-12 items-center">
					{/* Left Content */}
					<div className="text-white">
						<Badge className="mb-4 bg-white/10 text-indigo-200 border-indigo-400/30">
							Plateforme OPCVM Africaine
						</Badge>
						<h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
							Investissez dans l&apos;avenir de l&apos;
							<span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
								Afrique
							</span>
						</h1>
						<p className="text-xl text-indigo-100/80 mb-8 leading-relaxed">
							{slides[currentSlide].description}
						</p>

						<div className="flex flex-wrap gap-4">
							<Link href="/Opcvm/recherche">
								<Button
									size="lg"
									className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-indigo-500/25"
								>
									Explorer les Fonds
									<svg
										className="w-5 h-5 ml-2"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M14 5l7 7m0 0l-7 7m7-7H3"
										/>
									</svg>
								</Button>
							</Link>
							<Link href="/contact">
								<Button
									variant="outline"
									size="lg"
									className="border-white/30 text-blue-500 hover:text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl"
								>
									Nous Contacter
								</Button>
							</Link>
						</div>

						{/* Slide Indicators */}
						<div className="flex gap-2 mt-8">
							{slides.map((_, idx) => (
								<button
									key={idx}
									onClick={() => setCurrentSlide(idx)}
									className={cn(
										'w-12 h-1.5 rounded-full transition-all duration-300',
										idx === currentSlide ? 'bg-indigo-400' : 'bg-white/30',
									)}
								/>
							))}
						</div>
					</div>

					{/* Right Image */}
					<div className="relative">
						<div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
							<Image
								src={slides[currentSlide].image}
								alt={slides[currentSlide].title}
								width={400}
								height={400}
								className="w-full h-[400px] object-cover transition-all duration-500"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
							<div className="absolute bottom-6 left-6 right-6">
								<h3 className="text-2xl font-bold text-white mb-2">
									{slides[currentSlide].title}
								</h3>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

// Stats Section Component
function StatsSection() {
  const stats = [
    { title: 'Fonds OPCVM', value: '500+', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg> },
    { title: 'Pays Couverts', value: '15+', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
    { title: 'Sociétés de Gestion', value: '50+', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> },
    { title: 'Utilisateurs Actifs', value: '10K+', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg> },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <StatCard
              key={idx}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              variant={idx === 0 ? 'gradient' : 'default'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// About Section Component
function AboutSection() {
  const [activeTab, setActiveTab] = useState<'about' | 'vision'>('about');

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4">À Propos</Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Découvrez Fundafrique
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Une plateforme dynamique spécialisée dans les services financiers en Afrique
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          <Button
            variant={activeTab === 'about' ? 'default' : 'outline'}
            onClick={() => setActiveTab('about')}
            className={cn(
              'px-6 py-3 rounded-xl',
              activeTab === 'about' && 'bg-gradient-to-r from-indigo-500 to-purple-500'
            )}
          >
            Qui sommes-nous ?
          </Button>
          <Button
            variant={activeTab === 'vision' ? 'default' : 'outline'}
            onClick={() => setActiveTab('vision')}
            className={cn(
              'px-6 py-3 rounded-xl',
              activeTab === 'vision' && 'bg-gradient-to-r from-indigo-500 to-purple-500'
            )}
          >
            Notre Vision
          </Button>
        </div>

        {/* Content */}
        <Card className="p-8 lg:p-12 border-0 shadow-xl">
          {activeTab === 'about' ? (
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  OPCVM - Excellence Financière
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Nous sommes une plateforme dynamique spécialisée dans la fourniture de services
                  financiers en Afrique, alliant expertise locale et technologie de pointe.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Notre mission est d&apos;offrir des services de gestion d&apos;actifs, de conseil financier,
                  et de solutions technologiques de premier ordre pour stimuler la croissance et
                  la prospérité en Afrique.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: 'Analyse de Portefeuille', desc: 'Évaluation minutieuse pour optimisation' },
                  { title: 'Mise en Concurrence', desc: 'Sélection des meilleurs gérants' },
                  { title: 'Stratégies Globales', desc: 'Accès à des stratégies diversifiées' },
                  { title: 'Fonds Dédiés', desc: 'Immobilier, ETF et plus' },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-xl">
                    <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Technologie & Innovation
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  L&apos;avenir de la finance est numérique et nous sommes en première ligne.
                  Notre vision est de dynamiser le marché africain en introduisant de nouvelles
                  stratégies et en établissant des normes plus élevées.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: 'Robot Advisor', desc: 'Gestion IA optimisée' },
                  { title: 'KYC Digitalisé', desc: 'Conformité automatisée' },
                  { title: 'Blockchain', desc: 'Transactions sécurisées' },
                  { title: 'Profilage Client', desc: 'Solutions personnalisées' },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-xl">
                    <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}

// Services Section Component
function ServicesSection() {
  const services = [
    {
      title: 'Fonds OPCVM',
      description: 'Accédez à une large gamme de fonds OPCVM africains avec des analyses détaillées.',
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
      href: '/Opcvm/recherche',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Sociétés de Gestion',
      description: 'Découvrez les meilleures sociétés de gestion en Afrique et leurs performances.',
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
      href: '/Fundmanager/recherche',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Comparaison',
      description: 'Comparez les fonds et trouvez les meilleures opportunités d\'investissement.',
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" /></svg>,
      href: '/Outils/comparaison',
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Mon Portefeuille',
      description: 'Gérez votre portefeuille et suivez vos investissements en temps réel.',
      icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
      href: '/panel/portefeuille',
      color: 'from-emerald-500 to-teal-500',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4">Services</Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Nos Services Principaux
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez nos outils et services pour optimiser vos investissements
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <Link key={idx} href={service.href} className="no-underline group">
              <Card className="p-6 h-full border-2 border-transparent hover:border-indigo-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className={cn(
                  'w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white mb-4',
                  service.color
                )}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm">
                  {service.description}
                </p>
                <div className="mt-4 flex items-center text-indigo-600 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  En savoir plus
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section Component
function CTASection() {
  return (
		<section className="py-20 bg-gradient-to-br from-indigo-600 to-purple-700">
			<div className="max-w-4xl mx-auto px-4 text-center">
				<h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
					Prêt à commencer votre parcours d&apos;investissement ?
				</h2>
				<p className="text-xl text-indigo-100 mb-8">
					Rejoignez des milliers d&apos;investisseurs qui font confiance à
					Fundafrique
				</p>
				<div className="flex flex-wrap justify-center gap-4">
					<Link href="/auth/login">
						<Button
							size="lg"
							className="bg-white text-indigo-600 hover:bg-indigo-50 px-8 py-6 text-lg rounded-xl"
						>
							Créer un compte gratuit
						</Button>
					</Link>
					<Link href="/contact">
						<Button
							variant="outline"
							size="lg"
							className="border-white text-blue-500 hover:text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl"
						>
							Contactez-nous
						</Button>
					</Link>
				</div>
			</div>
		</section>
	);
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-xl font-bold">Fundafrique</span>
            </div>
            <p className="text-slate-400 text-sm">
              La plateforme de référence pour les fonds OPCVM en Afrique.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/accueil" className="hover:text-white transition-colors no-underline text-slate-400">Accueil</Link></li>
              <li><Link href="/Opcvm/recherche" className="hover:text-white transition-colors no-underline text-slate-400">Fonds OPCVM</Link></li>
              <li><Link href="/Fundmanager/recherche" className="hover:text-white transition-colors no-underline text-slate-400">Sociétés de Gestion</Link></li>
              <li><Link href="/Outils/comparaison" className="hover:text-white transition-colors no-underline text-slate-400">Comparaison</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Légal</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="#" className="hover:text-white transition-colors no-underline text-slate-400">Conditions d&apos;utilisation</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors no-underline text-slate-400">Politique de confidentialité</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors no-underline text-slate-400">Mentions légales</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                contact@fundafrique.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Fundafrique. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function AccueilNew() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <ServicesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
