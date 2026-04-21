'use client';

import React, { Fragment, useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import Header from '../Header';
import { FilterTag, Pagination } from '@/components/molecules';
import { FilterPanel, DataTable } from '@/components/organisms';
import type { FilterOption, FilterConfig, Column, SortConfig } from '@/components/organisms';
import { fundsService } from '@/services';

// Types
interface Country {
	id?: number;
	pays: string;
	companyCount: number;
	fondscount: number;
	encours?: string;
}

interface CountriesResponse {
	code?: number;
	data: {
		countriesWithCompanies: Country[];
	};
}

// Hook personnalisé pour la gestion des filtres
function useSearchFilters() {
	const [selectedPays, setSelectedPays] = useState<FilterOption | null>(null);

	const handleFilterChange = useCallback(
		(filterId: string, value: FilterOption | FilterOption[] | null) => {
			if (filterId === 'pays') {
				setSelectedPays(value as FilterOption | null);
			}
		},
		[],
	);

	const clearAll = useCallback(() => {
		setSelectedPays(null);
	}, []);

	const activeCount = selectedPays ? 1 : 0;

	return {
		selectedPays,
		setSelectedPays,
		handleFilterChange,
		clearAll,
		activeCount,
		selectedValues: {
			pays: selectedPays,
		},
	};
}

// Drapeaux des pays africains
const countryFlags: Record<string, string> = {
	'Maroc': '🇲🇦',
	'Tunisie': '🇹🇳',
	'Algérie': '🇩🇿',
	'Côte d\'Ivoire': '🇨🇮',
	'Sénégal': '🇸🇳',
	'Cameroun': '🇨🇲',
	'Gabon': '🇬🇦',
	'Mali': '🇲🇱',
	'Burkina Faso': '🇧🇫',
	'Bénin': '🇧🇯',
	'Togo': '🇹🇬',
	'Niger': '🇳🇪',
	'Guinée': '🇬🇳',
	'Mauritanie': '🇲🇷',
	'Rwanda': '🇷🇼',
	'Kenya': '🇰🇪',
	'Nigeria': '🇳🇬',
	'Afrique du Sud': '🇿🇦',
	'Égypte': '🇪🇬',
	'Ghana': '🇬🇭',
	'Tanzanie': '🇹🇿',
	'Ouganda': '🇺🇬',
	'Éthiopie': '🇪🇹',
	'Congo': '🇨🇬',
	'RDC': '🇨🇩',
	'Maurice': '🇲🇺',
	'Madagascar': '🇲🇬',
};

function getCountryFlag(pays: string): string {
	return countryFlags[pays] || '🌍';
}

export default function PaysSearchView() {
	// États principaux
	const [countries, setCountries] = useState<CountriesResponse | null>(null);
	const [originalCountries, setOriginalCountries] = useState<CountriesResponse | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState('');

	// Options des filtres
	const [optionsPays, setOptionsPays] = useState<FilterOption[]>([]);

	// Pagination
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(20);

	// Tri
	const [sortConfig, setSortConfig] = useState<SortConfig>({
		key: 'pays',
		direction: 'asc',
	});

	// Panel de filtre
	const [showFilterPanel, setShowFilterPanel] = useState(false);

	// Hook des filtres
	const {
		selectedPays,
		setSelectedPays,
		handleFilterChange,
		clearAll,
		activeCount,
		selectedValues,
	} = useSearchFilters();

	// Configuration des filtres
	const filterConfigs: FilterConfig[] = [
		{
			id: 'pays',
			label: 'Pays',
			icon: '🌍',
			iconBgColor: 'bg-blue-100 text-blue-600',
			type: 'radio',
			options: optionsPays,
		},
	];

	// Configuration des colonnes du tableau
	const columns: Column<Country>[] = [
		{
			key: 'pays',
			header: 'Pays',
			width: '4fr',
			sortable: true,
			render: (country: Country) => (
				<div className="flex items-center gap-4">
					<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl shadow-sm group-hover:shadow-md transition-shadow">
						{getCountryFlag(country.pays)}
					</div>
					<span className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
						{country.pays}
					</span>
				</div>
			),
		},
		{
			key: 'companyCount',
			header: 'Sociétés de gestion',
			width: '2fr',
			sortable: true,
			render: (country: Country) => (
				<span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-50 text-purple-700">
					{country.companyCount} sociétés
				</span>
			),
		},
		{
			key: 'fondscount',
			header: 'Nombre de fonds',
			width: '2fr',
			sortable: true,
			render: (country: Country) => (
				<span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700">
					{country.fondscount} fonds
				</span>
			),
		},
		{
			key: 'encours',
			header: 'Encours',
			width: '2fr',
			sortable: true,
			render: (country: Country) => (
				<span className="text-gray-900 font-medium">
					{country.encours || '-'}
				</span>
			),
		},
	];

	// Chargement initial des données
	useEffect(() => {
		async function fetchInitialData() {
			setIsLoading(true);
			try {
				const data = await fundsService.getPaysAll();

				if (data?.data?.countriesWithCompanies) {
					setCountries(data);
					setOriginalCountries(data);

					// Mapper les options pour le filtre
					const mappedOptions = data.data.countriesWithCompanies.map((country: Country) => ({
						value: country.pays,
						label: country.pays,
					}));
					setOptionsPays(mappedOptions);
				}
			} catch (err) {
				console.error('Erreur lors du chargement:', err);
				setError('Impossible de charger les données');
			} finally {
				setIsLoading(false);
			}
		}
		fetchInitialData();
	}, []);

	// Fonction de recherche/filtrage
	const handleSearch = useCallback(() => {
		setShowFilterPanel(false);

		if (!originalCountries?.data?.countriesWithCompanies) return;

		if (selectedPays) {
			const filtered = originalCountries.data.countriesWithCompanies.filter(
				(country) => country.pays === selectedPays.value,
			);
			setCountries({ data: { countriesWithCompanies: filtered } });
		} else {
			setCountries(originalCountries);
		}
		setCurrentPage(1);
	}, [selectedPays, originalCountries]);

	// Fonction de tri
	const handleSort = useCallback(
		(key: string) => {
			const direction =
				sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc';
			setSortConfig({ key, direction });

			if (countries?.data?.countriesWithCompanies) {
				const sorted = [...countries.data.countriesWithCompanies].sort((a, b) => {
					const aVal = (a as Record<string, any>)[key];
					const bVal = (b as Record<string, any>)[key];

					// Gestion des valeurs numériques
					if (key === 'companyCount' || key === 'fondscount') {
						const aNum = Number(aVal) || 0;
						const bNum = Number(bVal) || 0;
						return direction === 'asc' ? aNum - bNum : bNum - aNum;
					}

					// Gestion des chaînes
					const aStr = String(aVal || '');
					const bStr = String(bVal || '');
					if (aStr < bStr) return direction === 'asc' ? -1 : 1;
					if (aStr > bStr) return direction === 'asc' ? 1 : -1;
					return 0;
				});
				setCountries({ data: { countriesWithCompanies: sorted } });
			}
		},
		[countries, sortConfig],
	);

	// Supprimer un filtre
	const removeFilter = useCallback(() => {
		setSelectedPays(null);
		if (originalCountries) {
			setCountries(originalCountries);
		}
		setCurrentPage(1);
	}, [originalCountries, setSelectedPays]);

	// Réinitialiser tous les filtres
	const clearAllFilters = useCallback(() => {
		clearAll();
		if (originalCountries) {
			setCountries(originalCountries);
		}
		setCurrentPage(1);
	}, [clearAll, originalCountries]);

	// Calculs de pagination
	const totalItems = countries?.data?.countriesWithCompanies?.length || 0;
	const totalPages = Math.ceil(totalItems / itemsPerPage);
	const paginatedCountries =
		countries?.data?.countriesWithCompanies?.slice(
			(currentPage - 1) * itemsPerPage,
			currentPage * itemsPerPage,
		) || [];

	return (
		<Fragment>
			<Header />

			<main className="min-h-screen bg-[#f8f9fc]">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
					{/* Header */}
					<div className="flex items-center justify-between mb-8">
						<div>
							<h1 className="text-3xl md:text-4xl font-bold text-gray-900">
								Pays
							</h1>
							<p className="text-gray-500 mt-1">
								Découvrez les marchés financiers africains par pays
							</p>
						</div>
					</div>

					{/* Stats Cards */}
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
						<div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
							<div className="flex items-center gap-4">
								<div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl">
									🌍
								</div>
								<div>
									<p className="text-sm text-gray-500">Pays</p>
									<p className="text-2xl font-bold text-gray-900">{totalItems}</p>
								</div>
							</div>
						</div>
						<div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
							<div className="flex items-center gap-4">
								<div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-2xl">
									🏛️
								</div>
								<div>
									<p className="text-sm text-gray-500">Sociétés de gestion</p>
									<p className="text-2xl font-bold text-gray-900">
										{countries?.data?.countriesWithCompanies?.reduce(
											(sum, c) => sum + (c.companyCount || 0),
											0,
										) || 0}
									</p>
								</div>
							</div>
						</div>
						<div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
							<div className="flex items-center gap-4">
								<div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-2xl">
									📊
								</div>
								<div>
									<p className="text-sm text-gray-500">Fonds</p>
									<p className="text-2xl font-bold text-gray-900">
										{countries?.data?.countriesWithCompanies?.reduce(
											(sum, c) => sum + (c.fondscount || 0),
											0,
										) || 0}
									</p>
								</div>
							</div>
						</div>
					</div>

					{/* Filters Section */}
					<div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6 shadow-sm">
						<div className="flex flex-wrap items-center gap-3">
							{/* Add Filter Button */}
							<div className="relative">
								<button
									onClick={() => setShowFilterPanel(!showFilterPanel)}
									className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors font-medium"
								>
									<svg
										className="w-5 h-5"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
										/>
									</svg>
									<span>Filtrer par pays</span>
									{activeCount > 0 && (
										<span className="ml-1 px-2 py-0.5 bg-indigo-600 text-white text-xs rounded-full">
											{activeCount}
										</span>
									)}
								</button>

								{/* Filter Panel */}
								<FilterPanel
									filters={filterConfigs}
									selectedValues={selectedValues}
									onFilterChange={handleFilterChange}
									onApply={handleSearch}
									isOpen={showFilterPanel}
									onClose={() => setShowFilterPanel(false)}
								/>
							</div>

							{/* Active Filter Tags */}
							{selectedPays && (
								<FilterTag
									label="Pays"
									value={selectedPays.value}
									icon={getCountryFlag(selectedPays.value)}
									variant="blue"
									onRemove={removeFilter}
								/>
							)}

							{activeCount === 0 && (
								<span className="text-gray-400 text-sm">
									Aucun filtre appliqué
								</span>
							)}

							{activeCount > 0 && (
								<button
									onClick={clearAllFilters}
									className="text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors ml-2"
								>
									Effacer tout
								</button>
							)}

							{/* Search Button */}
							<button
								onClick={handleSearch}
								disabled={isLoading}
								className="ml-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl transition-colors font-semibold shadow-sm"
							>
								{isLoading ? (
									<span className="flex items-center gap-2">
										<svg
											className="animate-spin h-4 w-4"
											fill="none"
											viewBox="0 0 24 24"
										>
											<circle
												className="opacity-25"
												cx="12"
												cy="12"
												r="10"
												stroke="currentColor"
												strokeWidth="4"
											/>
											<path
												className="opacity-75"
												fill="currentColor"
												d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
											/>
										</svg>
										Recherche...
									</span>
								) : (
									'Rechercher'
								)}
							</button>
						</div>
					</div>

					{/* Error Message */}
					{error && (
						<div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 flex items-center gap-3">
							<svg
								className="w-5 h-5 flex-shrink-0"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
								/>
							</svg>
							{error}
						</div>
					)}

					{/* Results Table */}
					<DataTable<Country>
						columns={columns}
						data={paginatedCountries}
						isLoading={isLoading}
						sortConfig={sortConfig}
						onSort={handleSort}
						getRowKey={(country) => country.pays}
						getRowLink={(country) => `/pays/${encodeURIComponent(country.pays.replace(/ /g, '-'))}`}
						emptyTitle="Aucun pays trouvé"
						emptyDescription="Essayez de modifier vos critères de recherche"
						loadingText="Chargement des pays..."
					/>

					{/* Pagination */}
					{paginatedCountries.length > 0 && (
						<div className="mt-6">
							<Pagination
								currentPage={currentPage}
								totalPages={totalPages}
								totalItems={totalItems}
								itemsPerPage={itemsPerPage}
								onPageChange={setCurrentPage}
								onItemsPerPageChange={setItemsPerPage}
							/>
						</div>
					)}
				</div>
			</main>
		</Fragment>
	);
}
