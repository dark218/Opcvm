'use client';

import Link from 'next/link';
import React, { Fragment, useEffect, useState, useCallback } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import Header from '../../../Header';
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
	pays: string;
	regulateur: string;
}

interface DataItem {
	count: number;
	categorie_globale: string;
	fond_investissement: {
		nom_fond: string;
		categorie_globale: string;
	};
	volatility1an: number;
	perfannu1an: number;
	volatility3an: number;
	perfannu3an: number;
	volatility5an: number;
	perfannu5an: number;
}

// ============================================
// COMPOSANTS INTERNES
// ============================================

// Onglets de navigation
function SocieteTabs({ id, activeTab = 'statistique' }: { id: string; activeTab?: string }) {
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

// Sélecteur de période
function PeriodSelector({
	selectedPeriod,
	onSelect,
}: {
	selectedPeriod: string;
	onSelect: (period: string) => void;
}) {
	const periods = [
		{ key: '1an', label: '1 an' },
		{ key: '3ans', label: '3 ans' },
		{ key: '5ans', label: '5 ans' },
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
export default function StatistiqueView(props: PageProps) {
	const id = props.params.fondId.replace(/-/g, ' ');
	const encodedId = props.params.fondId;

	// États
	const [societe, setSociete] = useState<SocieteData | null>(null);
	const [data, setData] = useState<DataItem[]>([]);
	const [data1, setData1] = useState<Record<string, number>>({});
	const [data2, setData2] = useState<DataItem[]>([]);
	const [totalfonds, setTotalfonds] = useState<number>(0);
	const [selectedDevise, setSelectedDevise] = useState('');
	const [selectedPeriod, setSelectedPeriod] = useState('1an');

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

				const [societeRes, statsRes] = await Promise.all([
					fetch(`${urlconstant}/api/getSocietebyidfisrt/${id}`).then((r) => r.json()),
					fetch(`${urlconstant}/api/getSocietebyidstat/${id}`).then((r) => r.json()),
				]);

				if (societeRes?.data?.societe) {
					setSociete(societeRes.data.societe);
				}

				if (statsRes?.data) {
					setTotalfonds(statsRes.data.totalfonds || 0);
					setData(statsRes.data.repartition || []);
					setData1(statsRes.data.results2 || {});
					setData2(statsRes.data.performa || []);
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
					`${urlconstant}/api/getSocietebyidstat/${id}?query=${selectedValue}`,
				);
				const responseData = await response.json();

				if (responseData?.data) {
					setTotalfonds(responseData.data.totalfonds || 0);
					setData(responseData.data.repartition || []);
					setData1(responseData.data.results2 || {});
					setData2(responseData.data.performa || []);
				}

				Swal.close();
			} catch (error) {
				Swal.close();
				console.error('Erreur changement devise:', error);
			}
		},
		[id],
	);

	// Préparation des données pour les graphiques
	const categoriesData = data.map((item) => item.categorie_globale);
	const categoriesData1 = Object.keys(data1);
	const allCategories = Array.from(new Set([...categoriesData, ...categoriesData1]));

	const seriesData = allCategories.map((category) => {
		const count = data.find((item) => item.categorie_globale === category)?.count || 0;
		const sumActifNet = data1[category] || 0;

		return {
			name: category,
			y: Math.round(sumActifNet),
			count: count,
		};
	});

	// Couleurs par catégorie
	const categoriesColors: Record<string, string> = {
		ACTIONS: '#544fc5',
		DIVERSIFIE: '#00e272',
		MONETAIRE: '#fe6a35',
		OBLIGATIONS: '#2caffe',
		AUTRES: '#33FF57',
	};

	// Filtrage des données de performance selon la période
	const filteredPerforma = data2.filter((item) => {
		if (selectedPeriod === '1an') {
			return item.volatility1an !== null && item.perfannu1an !== null;
		} else if (selectedPeriod === '3ans') {
			return item.volatility3an !== null && item.perfannu3an !== null;
		} else if (selectedPeriod === '5ans') {
			return item.volatility5an !== null && item.perfannu5an !== null;
		}
		return false;
	});

	// Données pour le scatter chart
	const scatterSeriesData = filteredPerforma
		.map((item) => {
			let volatility, perfannu;
			if (selectedPeriod === '1an') {
				volatility = item.volatility1an;
				perfannu = item.perfannu1an;
			} else if (selectedPeriod === '3ans') {
				volatility = item.volatility3an;
				perfannu = item.perfannu3an;
			} else if (selectedPeriod === '5ans') {
				volatility = item.volatility5an;
				perfannu = item.perfannu5an;
			}

			volatility = parseFloat(parseFloat(String(volatility)).toFixed(2));
			perfannu = parseFloat(parseFloat(String(perfannu)).toFixed(2));

			return {
				name: item.fond_investissement?.nom_fond || '',
				data: [{ x: volatility, y: perfannu, name: item.fond_investissement?.nom_fond || '' }],
				color: categoriesColors[item.fond_investissement?.categorie_globale] || '#000000',
				marker: { symbol: 'circle' },
			};
		})
		.filter((item) => item !== null);

	// Configuration des graphiques
	const pieChartOptions1: Highcharts.Options = {
		chart: { type: 'pie', height: 350 },
		title: { text: "Répartition par classe d'actifs du nombre de fonds" },
		series: [
			{
				name: 'Fonds',
				type: 'pie',
				data: seriesData.map(({ name, count }) => ({ name, y: count })),
			},
		],
	};

	const pieChartOptions2: Highcharts.Options = {
		chart: { type: 'pie', height: 350 },
		title: { text: "Répartition par classe d'actifs des AUMs" },
		series: [
			{
				name: 'AUM',
				type: 'pie',
				data: seriesData.map(({ name, y }) => ({ name, y })),
			},
		],
	};

	const barChartOptions: Highcharts.Options = {
		chart: { type: 'bar', height: 350 },
		title: { text: 'Répartition par notation du nombre de fonds' },
		xAxis: {
			categories: seriesData.map(({ name }) => name),
			title: { text: null },
		},
		yAxis: {
			min: 0,
			title: { text: 'AUM' },
		},
		series: [
			{
				name: 'AUM',
				type: 'bar',
				data: seriesData.map(({ y }) => y),
				color: '#6366f1',
			},
		],
		plotOptions: {
			bar: { borderRadius: 4 },
		},
	};

	const scatterChartOptions: Highcharts.Options = {
		chart: { type: 'scatter', height: 350 },
		title: { text: `Profil risque / rendement des fonds (${selectedPeriod})` },
		xAxis: {
			title: { text: `Volatilité ${selectedPeriod} %` },
		},
		yAxis: {
			title: { text: `Performance annualisée ${selectedPeriod} %` },
			plotLines: [
				{
					color: 'red',
					width: 2,
					value: 0,
					zIndex: 5,
				},
			],
		},
		legend: { enabled: false },
		plotOptions: {
			scatter: {
				marker: { symbol: 'circle', radius: 5, lineWidth: 1 },
				tooltip: {
					headerFormat: '<b>{series.name}</b><br>',
					pointFormatter: function (this: Highcharts.Point): string {
						const color = this.y! > 0 ? 'green' : 'red';
						return `Volatilité: ${this.x}%<br>Performance annualisée: <span style="color: ${color}">${this.y}%</span>`;
					},
				},
			},
		},
		series: scatterSeriesData as Highcharts.SeriesOptionsType[],
	};

	// JSON-LD pour SEO
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: societe?.nom || id,
		description: `Statistiques de ${societe?.nom || id}`,
		identifier: id,
	};

	return (
		<Fragment>
			<Header />
			<Head>
				<title>{societe?.nom} - Graphiques de synthèse - Fundafrique</title>
				<meta name="description" content={`Statistiques de la société ${societe?.nom}`} />
				<meta name="robots" content="index, follow" />
				<meta property="og:title" content={`${societe?.nom} - Graphiques de synthèse`} />
				<meta property="og:description" content={societe?.nom} />
				<meta property="og:image" content={`${urlsite}/images/logo.png`} />
				<meta property="og:type" content="website" />
				<link rel="canonical" href={`${urlsite}/Fundmanager/statistique/${encodedId}`} />
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
			</Head>

			<div className="min-h-screen bg-[#f8f9fc]">
				<div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
					<section className="content">
						<div className="col-md-12 col-12">
							{/* Header */}
							<div className="flex items-center justify-between mb-8">
								<div>
									<h1 className="text-3xl md:text-4xl font-bold text-gray-900">
										{societe?.nom || id}
									</h1>
									<div className="flex items-center gap-3 mt-2">
										<span className="text-sm text-gray-500">{societe?.pays || '-'}</span>
										{societe?.regulateur && (
											<>
												<span className="text-gray-300">|</span>
												<span className="text-sm text-gray-500">{societe?.regulateur}</span>
											</>
										)}
									</div>
								</div>
							</div>

							{/* Tabs */}
							<SocieteTabs id={encodedId} activeTab="statistique" />

							{/* Sélecteur de devise */}
							<div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-6">
								<div className="flex items-center justify-center gap-4">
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
									<span className="text-sm text-gray-500 ml-4">
										Total fonds: <span className="font-semibold text-gray-900">{totalfonds}</span>
									</span>
								</div>
							</div>

							{/* Graphiques - Grille 2x2 */}
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
								{/* Pie Chart 1 - Nombre de fonds */}
								<div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
									<div className="px-6 py-4 border-b border-gray-100">
										<h2 className="text-lg font-semibold text-gray-900">
											Répartition par classe d&apos;actifs (Nombre de fonds)
										</h2>
									</div>
									<div className="p-6">
										<div className="w-full overflow-hidden">
											<HighchartsReact
												highcharts={Highcharts}
												options={pieChartOptions1}
												containerProps={{ style: { width: '100%', height: '350px' } }}
											/>
										</div>
									</div>
								</div>

								{/* Pie Chart 2 - AUMs */}
								<div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
									<div className="px-6 py-4 border-b border-gray-100">
										<h2 className="text-lg font-semibold text-gray-900">
											Répartition par classe d&apos;actifs (AUMs)
										</h2>
									</div>
									<div className="p-6">
										<div className="w-full overflow-hidden">
											<HighchartsReact
												highcharts={Highcharts}
												options={pieChartOptions2}
												containerProps={{ style: { width: '100%', height: '350px' } }}
											/>
										</div>
									</div>
								</div>

								{/* Bar Chart - Notation */}
								<div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
									<div className="px-6 py-4 border-b border-gray-100">
										<h2 className="text-lg font-semibold text-gray-900">
											Répartition par notation
										</h2>
									</div>
									<div className="p-6">
										<div className="w-full overflow-hidden">
											<HighchartsReact
												highcharts={Highcharts}
												options={barChartOptions}
												containerProps={{ style: { width: '100%', height: '350px' } }}
											/>
										</div>
									</div>
								</div>

								{/* Scatter Chart - Risque/Rendement */}
								<div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
									<div className="px-6 py-4 border-b border-gray-100">
										<div className="flex items-center justify-between">
											<h2 className="text-lg font-semibold text-gray-900">
												Profil risque / rendement
											</h2>
											<PeriodSelector
												selectedPeriod={selectedPeriod}
												onSelect={setSelectedPeriod}
											/>
										</div>
									</div>
									<div className="p-6">
										<div className="w-full overflow-hidden">
											<HighchartsReact
												highcharts={Highcharts}
												options={scatterChartOptions}
												containerProps={{ style: { width: '100%', height: '350px' } }}
											/>
										</div>
									</div>
								</div>
							</div>
						</div>
					</section>
				</div>
			</div>
		</Fragment>
	);
}