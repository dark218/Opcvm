'use client';

import Link from 'next/link';
import React, { Fragment, useEffect, useState, useCallback } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import Select from 'react-select';
import Header from '../../Header';
import { urlconstant, urlsite } from '@/app/constants';
import Head from 'next/head';
import Swal from 'sweetalert2';

// ============================================
// TYPES
// ============================================
interface PageProps {
	params: {
		fondId: string;
	};
}

interface SocieteData {
	nom: string;
	description: string;
	numeroagrement: string;
	email: string;
	site_web: string;
	dateimmatriculation: string;
	regulateur: string;
	tel: string;
	pays: string;
	devise: string;
	sumActifNet: number;
	nbreFond: number;
	latestDate: string;
}

interface SocieteOption {
	value: string;
	label: string;
}

// ============================================
// UTILITAIRES
// ============================================
function numberFormat(
	number: number,
	decimals = 0,
	decimalSeparator = '.',
	thousandSeparator = ' ',
) {
	const fixedNumber = number.toFixed(decimals);
	const parts = fixedNumber.split('.');
	parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator);
	return parts.join(decimalSeparator);
}

// ============================================
// COMPOSANTS INTERNES
// ============================================

// Onglets de navigation
function SocieteTabs({ id, activeTab = 'fiche' }: { id: string; activeTab?: string }) {
	const tabs = [
		{ key: 'fiche', label: 'Fiche récapitulative', href: `/Fundmanager/${id}` },
		{ key: 'opcvm', label: 'Liste des fonds', href: `/Fundmanager/Opcvm/${id}` },
		{ key: 'statistique', label: 'Graphiques de synthèse', href: `/Fundmanager/statistique/${id}` },
	];

	return (
		<div className="flex gap-6 mb-6 border-b border-gray-200 overflow-x-auto">
			{tabs.map((tab) => (
				<Link
					key={tab.key}
					href={tab.href}
					className={`pb-4 font-medium whitespace-nowrap no-underline transition-colors ${
						activeTab === tab.key
							? 'text-gray-900 border-b-2 border-indigo-600 font-semibold'
							: 'text-gray-500 hover:text-gray-900'
					}`}
				>
					{tab.label}
				</Link>
			))}
		</div>
	);
}

// Sélecteur de période pour le graphique
function PeriodSelector({
	selectedPeriod,
	onSelect,
}: {
	selectedPeriod: number;
	onSelect: (period: number) => void;
}) {
	const periods = [
		{ key: 3, label: '3 ans' },
		{ key: 5, label: '5 ans' },
		{ key: 8, label: '8 ans' },
	];

	return (
		<div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
			{periods.map((period) => (
				<button
					key={period.key}
					onClick={() => onSelect(period.key)}
					className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
						selectedPeriod === period.key
							? 'bg-white text-gray-900 shadow-sm'
							: 'text-gray-500 hover:text-gray-900'
					}`}
				>
					{period.label}
				</button>
			))}
		</div>
	);
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function SocieteDetailView(props: PageProps) {
	const id = props.params.fondId.replace(/-/g, ' ');
	const encodedId = props.params.fondId;

	// États
	const [societe, setSociete] = useState<SocieteData | null>(null);
	const [graphData, setGraphData] = useState<Record<string, number>>({});
	const [fundCountByYear, setFundCountByYear] = useState<Record<string, number>>({});
	const [societesOptions, setSocietesOptions] = useState<SocieteOption[]>([]);
	const [selectedSociete, setSelectedSociete] = useState<SocieteOption | null>(null);
	const [selectedDevise, setSelectedDevise] = useState('');
	const [filterYears, setFilterYears] = useState(3);

	// Désactiver les crédits Highcharts
	useEffect(() => {
		Highcharts.setOptions({ credits: { enabled: false } });
	}, []);

	// Chargement initial des données
	useEffect(() => {
		async function fetchData() {
			try {
				Swal.fire({
					title: 'Veuillez patienter',
					html: 'Chargement des résultats en cours...',
					allowOutsideClick: false,
					didOpen: () => {
						Swal.showLoading();
					},
				});

				const [societeRes, allSocietesRes] = await Promise.all([
					fetch(`${urlconstant}/api/getSocietebyidfisrt/${id}`).then((r) => r.json()),
					fetch(`${urlconstant}/api/getsocieterecherche`).then((r) => r.json()),
				]);

				if (societeRes?.data) {
					setSociete({
						...societeRes.data.societe,
						sumActifNet: societeRes.data.sumActifNet,
						latestDate: societeRes.data.latestDate,
						nbreFond: societeRes.data.nbrePart,
					});
					setGraphData(societeRes.data.graph || {});
					setFundCountByYear(societeRes.data.fundCountByYear || {});
				}

				if (allSocietesRes?.data?.societes) {
					setSocietesOptions(
						allSocietesRes.data.societes.map((s: any) => ({
							value: s.nom,
							label: s.nom,
						})),
					);
				}

				Swal.close();
			} catch (error) {
				Swal.close();
				console.error('Erreur lors du chargement:', error);
			}
		}
		fetchData();
	}, [id]);

	// Changement de devise
	const handleDeviseChange = useCallback(
		async (e: React.ChangeEvent<HTMLSelectElement>) => {
			const selectedValue = e.target.value;
			setSelectedDevise(selectedValue);

			Swal.fire({
				title: 'Veuillez patienter',
				html: 'Chargement des résultats en cours...',
				allowOutsideClick: false,
				didOpen: () => {
					Swal.showLoading();
				},
			});

			try {
				const response = await fetch(
					`${urlconstant}/api/getSocietebyidfisrt/${id}?query=${selectedValue}`,
				);
				const data = await response.json();

				if (data?.data) {
					setGraphData(data.data.graph || {});
					setFundCountByYear(data.data.fundCountByYear || {});
					setSociete((prev) =>
						prev
							? {
									...prev,
									sumActifNet: data.data.sumActifNet,
									latestDate: data.data.latestDate,
									nbreFond: data.data.nbrePart,
								}
							: prev,
					);
				}
				Swal.close();
			} catch (error) {
				Swal.close();
				console.error('Erreur changement devise:', error);
			}
		},
		[id],
	);

	// Filtrage des données du graphique
	const currentYear = new Date().getFullYear();
	const filterYear = currentYear - filterYears;

	const filteredData: Record<string, number> = {};
	const filteredFundCount: Record<string, number> = {};

	for (const [year, actifNet] of Object.entries(graphData)) {
		if (parseInt(year) >= filterYear && parseInt(year) <= currentYear) {
			filteredData[year] = Math.round(actifNet as number);
		}
	}

	for (const [year, count] of Object.entries(fundCountByYear)) {
		if (parseInt(year) >= filterYear && parseInt(year) <= currentYear) {
			filteredFundCount[year] = count as number;
		}
	}

	const years = Object.keys(filteredData);
	const actifNets = Object.values(filteredData);
	const fundsPerYear = Object.values(filteredFundCount);

	// Configuration Highcharts
	const chartOptions: Highcharts.Options = {
		chart: {
			type: 'column',
			style: { fontFamily: 'inherit' },
		},
		title: { text: 'Actifs Nets par Année' },
		xAxis: {
			categories: years,
			title: { text: 'Année' },
		},
		yAxis: {
			min: 0,
			title: { text: 'Actifs Nets' },
		},
		tooltip: {
			formatter: function (this: Highcharts.TooltipFormatterContextObject) {
				const yearIndex: number = this.point?.index ?? 0;
				const numberOfFunds: number = fundsPerYear[yearIndex] ?? 0;
				const actifNet: number = this.y ?? 0;
				return `<b>${this.x}</b><br/>Actifs Nets: ${numberFormat(Math.round(actifNet), 0, '.', ' ')} <br/>Nombre de fonds: ${numberOfFunds}`;
			},
		},
		series: [
			{
				name: 'Actifs Nets',
				data: actifNets,
				type: 'column',
				color: '#6366f1',
			},
		],
		plotOptions: {
			column: { borderRadius: 4 },
		},
	};

	// JSON-LD pour SEO
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: societe?.nom || id,
		description: societe?.description || id,
		identifier: id,
	};

	return (
		<Fragment>
			<Header />
			<Head>
				<title>{societe?.nom} - Informations sur la société</title>
				<meta name="description" content={societe?.nom} />
				<meta name="robots" content="index, follow" />
				<meta property="og:title" content={`${societe?.nom} - Informations sur le fond`} />
				<meta property="og:description" content={societe?.nom} />
				<meta property="og:image" content={`${urlsite}/images/logo.png`} />
				<meta property="og:type" content="website" />
				<link rel="canonical" href={`${urlsite}/Fundmanager/${id}`} />
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
			</Head>

			<div className="min-h-screen bg-[#f8f9fc]">
				<div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
					<section className="content">
						<div className="col-md-12 col-12">
							{/* Header avec titre et recherche */}
							<div className="flex items-center justify-between mb-8">
								<div>
									<h1 className="text-3xl md:text-4xl font-bold text-gray-900">
										{societe?.nom || id}
									</h1>
									<div className="flex items-center gap-3 mt-2">
										<span className="text-sm text-gray-500">{societe?.pays}</span>
										{societe?.regulateur && (
											<>
												<span className="text-gray-300">|</span>
												<span className="text-sm text-gray-500">{societe?.regulateur}</span>
											</>
										)}
									</div>
								</div>
							</div>

							{/* Barre de recherche */}
							<div className="bg-white rounded-2xl border border-gray-200 p-4 mb-6 shadow-sm">
								<form className="flex items-center gap-3">
									<Select
										className="flex-1"
										options={societesOptions}
										value={selectedSociete}
										onChange={(opt) => setSelectedSociete(opt as SocieteOption)}
										placeholder="Rechercher une autre société..."
										styles={{
											control: (base, state) => ({
												...base,
												borderColor: state.isFocused ? '#6366f1' : '#e5e7eb',
												borderRadius: '12px',
												padding: '4px 8px',
												minHeight: '44px',
											}),
										}}
									/>
									<Link
										href={`/Fundmanager/${selectedSociete?.value?.replace(/ /g, '-') || ''}`}
										className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors no-underline"
									>
										Voir
									</Link>
								</form>
							</div>

							{/* Tabs */}
							<SocieteTabs id={encodedId} activeTab="fiche" />

							{/* Layout principal - 7/5 colonnes */}
							<div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
								{/* Colonne gauche - 7/12 */}
								<div className="lg:col-span-7 space-y-6">
									{/* Informations sur la société */}
									<div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
										<div className="px-6 py-4 border-b border-gray-100">
											<h2 className="text-lg font-semibold text-gray-900">
												Informations sur la société de gestion
											</h2>
										</div>
										<div className="p-6">
											<div className="grid grid-cols-2 gap-4">
												{[
													{ label: 'Société', value: societe?.nom },
													{ label: 'Pays', value: societe?.pays },
													{ label: 'Numéro agrément', value: societe?.numeroagrement },
													{ label: 'Société indépendante', value: 'Oui' },
													{ label: 'Nombre de parts référencées', value: societe?.nbreFond },
													{
														label: 'Encours des parts référencées',
														value: societe?.sumActifNet
															? `${numberFormat(Math.round(societe.sumActifNet), 0, '.', ' ')} du ${societe?.latestDate}`
															: '-',
													},
													{ label: 'Commercialisation', value: 'Global' },
													{ label: 'Site Internet', value: societe?.site_web || '-' },
												].map((item, idx) => (
													<div key={idx}>
														<span className="text-sm text-gray-500">{item.label}</span>
														<p className="text-sm font-medium text-gray-900 mt-1">
															{item.value || '-'}
														</p>
													</div>
												))}
											</div>
										</div>
									</div>

									{/* Présentation de la société */}
									<div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
										<div className="px-6 py-4 border-b border-gray-100">
											<h2 className="text-lg font-semibold text-gray-900">
												Présentation de la société
											</h2>
										</div>
										<div className="p-6">
											<p className="text-sm text-gray-700 leading-relaxed">
												{societe?.description || 'Aucune description disponible.'}
											</p>
										</div>
									</div>
								</div>

								{/* Colonne droite - 5/12 */}
								<div className="lg:col-span-5">
									{/* Graphique de l'évolution des encours */}
									<div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
										<div className="px-6 py-4 border-b border-gray-100">
											<h2 className="text-lg font-semibold text-gray-900">
												Graphique de l&apos;évolution des encours
											</h2>
										</div>
										<div className="p-6">
											{/* Sélecteur de devise */}
											<div className="flex items-center justify-center mb-4">
												<div className="flex items-center gap-3">
													<label className="text-sm font-medium text-gray-700">Devise:</label>
													<select
														className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
														onChange={handleDeviseChange}
														value={selectedDevise}
													>
														<option value="">Devise Locale</option>
														<option value="EUR">EUR</option>
														<option value="USD">USD</option>
													</select>
												</div>
											</div>

											{/* Sélecteur de période */}
											<div className="flex justify-center mb-4">
												<PeriodSelector selectedPeriod={filterYears} onSelect={setFilterYears} />
											</div>

											{/* Graphique */}
											<div className="w-full overflow-hidden">
												<HighchartsReact
													highcharts={Highcharts}
													options={{
														...chartOptions,
														chart: {
															...chartOptions.chart,
															height: 300,
															width: null,
														},
													}}
													containerProps={{ style: { width: '100%', height: '300px' } }}
												/>
											</div>
										</div>
									</div>
								</div>
							</div>

							{/* Actualités */}
							<div className="mt-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
								<div className="px-6 py-4 border-b border-gray-100">
									<h2 className="text-lg font-semibold text-gray-900">Actualités</h2>
								</div>
								<div className="p-6">
									<p className="text-sm text-gray-400 text-center py-4">
										Aucune actualité disponible
									</p>
								</div>
							</div>

							{/* Récompenses */}
							<div className="mt-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
								<div className="px-6 py-4 border-b border-gray-100">
									<h2 className="text-lg font-semibold text-gray-900">Récompenses</h2>
								</div>
								<div className="p-6">
									<p className="text-sm text-gray-400 text-center py-4">
										Aucune récompense enregistrée
									</p>
								</div>
							</div>
						</div>
					</section>
				</div>
			</div>
		</Fragment>
	);
}