'use client';

import React, { Fragment, useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import Header from '../../Header';
import { FilterTag, Pagination } from '@/components/molecules';
import { FilterPanel, DataTable } from '@/components/organisms';
import type { FilterOption, FilterConfig, Column, SortConfig } from '@/components/organisms';
import { fundsService } from '@/services';

// Types
interface Societe {
	id: number;
	nom: string;
	pays: string;
	nombreFonds: number;
	sommeActifNet: string;
}

interface SocietesResponse {
	code: number;
	data: {
		societes: Societe[];
	};
}

// Hook personnalisé pour la gestion des filtres
function useSearchFilters() {
	const [selectedPays, setSelectedPays] = useState<FilterOption | null>(null);
	const [selectedSocietes, setSelectedSocietes] = useState<FilterOption[]>([]);

	const handleFilterChange = useCallback(
		(filterId: string, value: FilterOption | FilterOption[] | null) => {
			switch (filterId) {
				case 'pays':
					setSelectedPays(value as FilterOption | null);
					break;
				case 'societes':
					setSelectedSocietes((value as FilterOption[]) || []);
					break;
			}
		},
		[],
	);

	const clearAll = useCallback(() => {
		setSelectedPays(null);
		setSelectedSocietes([]);
	}, []);

	const activeCount = [selectedPays, selectedSocietes.length > 0].filter(Boolean).length;

	return {
		selectedPays,
		selectedSocietes,
		setSelectedPays,
		setSelectedSocietes,
		handleFilterChange,
		clearAll,
		activeCount,
		selectedValues: {
			pays: selectedPays,
			societes: selectedSocietes,
		},
	};
}

export default function FundManagerSearchView() {
	// États principaux
	const [societes, setSocietes] = useState<SocietesResponse | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState('');

	// Options des filtres
	const [societesOptions, setSocietesOptions] = useState<FilterOption[]>([]);
	const [optionsPays, setOptionsPays] = useState<FilterOption[]>([]);

	// Pagination
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(20);

	// Tri
	const [sortConfig, setSortConfig] = useState<SortConfig>({
		key: 'nom',
		direction: 'asc',
	});

	// Panel de filtre
	const [showFilterPanel, setShowFilterPanel] = useState(false);

	// Hook des filtres
	const {
		selectedPays,
		selectedSocietes,
		setSelectedPays,
		setSelectedSocietes,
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
		{
			id: 'societes',
			label: 'Sociétés',
			icon: '🏛️',
			iconBgColor: 'bg-purple-100 text-purple-600',
			type: 'multi-select',
			options: societesOptions,
		},
	];

	// Configuration des colonnes du tableau
	const columns: Column<Societe>[] = [
		{
			key: 'nom',
			header: 'Nom',
			width: '4fr',
			sortable: true,
			render: (societe: Societe) => (
				<div className="flex items-center gap-4">
					<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-sm group-hover:shadow-md transition-shadow">
						{societe.nom?.charAt(0)?.toUpperCase() || 'S'}
					</div>
					<span className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors truncate">
						{societe.nom}
					</span>
				</div>
			),
		},
		{
			key: 'pays',
			header: 'Pays',
			width: '2fr',
			sortable: true,
			render: (societe: Societe) => (
				<span className="text-gray-600">{societe.pays}</span>
			),
		},
		{
			key: 'nombreFonds',
			header: 'Nombre de fonds',
			width: '2fr',
			sortable: true,
			render: (societe: Societe) => (
				<span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700">
					{societe.nombreFonds} fonds
				</span>
			),
		},
		{
			key: 'sommeActifNet',
			header: 'Actif net',
			width: '2fr',
			sortable: true,
			render: (societe: Societe) => (
				<span className="text-gray-900 font-medium">{societe.sommeActifNet}</span>
			),
		},
	];

	// Chargement initial des données
	useEffect(() => {
		async function fetchInitialData() {
			setIsLoading(true);
			try {
				const [paysData, societesData, listData] = await Promise.all([
					fundsService.getPays(),
					fundsService.getSocietes(),
					fundsService.listSocietes(),
				]);

				setOptionsPays(
					paysData?.data?.paysOptions?.map((p: any) => ({
						value: p.value,
						label: p.label,
					})) || [],
				);

				setSocietesOptions(
					societesData?.data?.societes?.map((s: any) => ({
						value: s.nom,
						label: s.nom,
					})) || [],
				);

				if (listData?.code === 200) {
					setSocietes(listData);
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

	// Fonction de recherche
	const handleSearch = useCallback(async () => {
		setIsLoading(true);
		setError('');
		setShowFilterPanel(false);

		try {
			const selectedValues = selectedSocietes.map((option) => option?.value);
			const responseData = await fundsService.listSocietesWithFilters(
				selectedValues.join(','),
				selectedPays?.value || '',
			);

			if (responseData?.code === 200) {
				setSocietes(responseData);
				setCurrentPage(1);
			} else {
				setError('Aucun résultat trouvé');
			}
		} catch (err) {
			console.error('Erreur recherche:', err);
			setError('Erreur de connexion au serveur');
		} finally {
			setIsLoading(false);
		}
	}, [selectedSocietes, selectedPays]);

	// Fonction de tri
	const handleSort = useCallback(
		(key: string) => {
			const direction =
				sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc';
			setSortConfig({ key, direction });

			if (societes?.data?.societes) {
				const sorted = [...societes.data.societes].sort((a, b) => {
					const aVal = (a as Record<string, any>)[key] || '';
					const bVal = (b as Record<string, any>)[key] || '';

					// Gestion des valeurs numériques
					if (key === 'nombreFonds') {
						const aNum = Number(aVal) || 0;
						const bNum = Number(bVal) || 0;
						return direction === 'asc' ? aNum - bNum : bNum - aNum;
					}

					if (aVal < bVal) return direction === 'asc' ? -1 : 1;
					if (aVal > bVal) return direction === 'asc' ? 1 : -1;
					return 0;
				});
				setSocietes({ ...societes, data: { societes: sorted } });
			}
		},
		[societes, sortConfig],
	);

	// Recharger toutes les données
	const reloadAllData = useCallback(async () => {
		setIsLoading(true);
		try {
			const responseData = await fundsService.listSocietes();
			if (responseData?.code === 200) {
				setSocietes(responseData);
				setCurrentPage(1);
			}
		} catch (err) {
			console.error('Erreur lors du rechargement:', err);
		} finally {
			setIsLoading(false);
		}
	}, []);

	// Supprimer un filtre
	const removeFilter = useCallback(
		async (type: string) => {
			let newPays = selectedPays;
			let newSocietes = selectedSocietes;

			if (type === 'pays') {
				setSelectedPays(null);
				newPays = null;
			} else if (type === 'societes') {
				setSelectedSocietes([]);
				newSocietes = [];
			}

			const hasFilters = newPays || newSocietes.length > 0;
			if (!hasFilters) {
				await reloadAllData();
			} else {
				setIsLoading(true);
				try {
					const selectedValues = newSocietes.map((option) => option?.value);
					const responseData = await fundsService.listSocietesWithFilters(
						selectedValues.join(','),
						newPays?.value || '',
					);
					if (responseData?.code === 200) {
						setSocietes(responseData);
						setCurrentPage(1);
					}
				} catch (err) {
					console.error('Erreur recherche:', err);
				} finally {
					setIsLoading(false);
				}
			}
		},
		[selectedPays, selectedSocietes, reloadAllData, setSelectedPays, setSelectedSocietes],
	);

	// Réinitialiser tous les filtres
	const clearAllFilters = useCallback(async () => {
		clearAll();
		await reloadAllData();
	}, [clearAll, reloadAllData]);

	// Calculs de pagination
	const totalItems = societes?.data?.societes?.length || 0;
	const totalPages = Math.ceil(totalItems / itemsPerPage);
	const paginatedSocietes =
		societes?.data?.societes?.slice(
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
								Sociétés de gestion
							</h1>
							<p className="text-gray-500 mt-1">
								Découvrez les sociétés de gestion africaines
							</p>
						</div>
					</div>

					{/* Tabs */}
					<div className="flex gap-8 mb-8 border-b border-gray-200">
						<Link
							href="/Opcvm/recherche"
							className="pb-4 text-gray-500 hover:text-gray-900 transition-colors font-medium no-underline"
						>
							Recherche
						</Link>
						<button className="pb-4 text-gray-900 border-b-2 border-indigo-600 font-semibold">
							Sociétés de gestion
						</button>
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
									<span>Ajouter un filtre</span>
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
									icon="🌍"
									variant="blue"
									onRemove={() => removeFilter('pays')}
								/>
							)}

							{selectedSocietes.length > 0 && (
								<FilterTag
									label="Sociétés"
									value={`${selectedSocietes.length} sociétés`}
									icon="🏛️"
									variant="purple"
									onRemove={() => removeFilter('societes')}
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
					<DataTable<Societe>
						columns={columns}
						data={paginatedSocietes}
						isLoading={isLoading}
						sortConfig={sortConfig}
						onSort={handleSort}
						getRowKey={(societe) => societe.id || societe.nom}
						getRowLink={(societe) => `/Fundmanager/${societe.nom.replace(/ /g, '-')}`}
						emptyTitle="Aucune société trouvée"
						emptyDescription="Essayez de modifier vos critères de recherche"
						loadingText="Chargement des sociétés..."
					/>

					{/* Pagination */}
					{paginatedSocietes.length > 0 && (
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
