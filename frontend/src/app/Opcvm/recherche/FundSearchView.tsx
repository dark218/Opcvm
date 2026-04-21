'use client';

import React, { Fragment, useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import Header from '../../Header';
import { FilterTag, Pagination } from '@/components/molecules';
import { FilterPanel, DataTable } from '@/components/organisms';
import type { FilterOption, FilterConfig, Column, SortConfig } from '@/components/organisms';
import { fundsService } from '@/services';

// Types
interface Fund {
	id: number;
	nom_fond: string;
	pays: string;
	societe_gestion: string;
}

interface FundsResponse {
	code: number;
	data: {
		fonds: Fund[];
	};
}

// Hook personnalisé pour la gestion des filtres de recherche
function useSearchFilters() {
	const [selectedPays, setSelectedPays] = useState<FilterOption | null>(null);
	const [selectedSociete, setSelectedSociete] = useState<FilterOption | null>(null);
	const [selectedFunds, setSelectedFunds] = useState<FilterOption[]>([]);

	const handleFilterChange = useCallback(
		(filterId: string, value: FilterOption | FilterOption[] | null) => {
			switch (filterId) {
				case 'pays':
					setSelectedPays(value as FilterOption | null);
					break;
				case 'societe':
					setSelectedSociete(value as FilterOption | null);
					break;
				case 'fonds':
					setSelectedFunds((value as FilterOption[]) || []);
					break;
			}
		},
		[],
	);

	const clearAll = useCallback(() => {
		setSelectedPays(null);
		setSelectedSociete(null);
		setSelectedFunds([]);
	}, []);

	const activeCount = [selectedPays, selectedSociete, selectedFunds.length > 0].filter(
		Boolean,
	).length;

	return {
		selectedPays,
		selectedSociete,
		selectedFunds,
		setSelectedPays,
		setSelectedSociete,
		setSelectedFunds,
		handleFilterChange,
		clearAll,
		activeCount,
		selectedValues: {
			pays: selectedPays,
			societe: selectedSociete,
			fonds: selectedFunds,
		},
	};
}

export default function FundSearchView() {
	// États principaux
	const [funds, setFunds] = useState<FundsResponse | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState('');

	// Options des filtres
	const [fundsOptions, setFundsOptions] = useState<FilterOption[]>([]);
	const [optionsSociete, setOptionsSociete] = useState<FilterOption[]>([]);
	const [optionsPays, setOptionsPays] = useState<FilterOption[]>([]);

	// Pagination
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(20);

	// Tri
	const [sortConfig, setSortConfig] = useState<SortConfig>({
		key: 'nom_fond',
		direction: 'asc',
	});

	// Panel de filtre
	const [showFilterPanel, setShowFilterPanel] = useState(false);

	// Hook des filtres
	const {
		selectedPays,
		selectedSociete,
		selectedFunds,
		setSelectedPays,
		setSelectedSociete,
		setSelectedFunds,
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
			id: 'societe',
			label: 'Société',
			icon: '🏛️',
			iconBgColor: 'bg-purple-100 text-purple-600',
			type: 'radio',
			options: optionsSociete,
		},
		{
			id: 'fonds',
			label: 'Fonds',
			icon: '📊',
			iconBgColor: 'bg-green-100 text-green-600',
			type: 'multi-select',
			options: fundsOptions,
		},
	];

	// Configuration des colonnes du tableau
	const columns: Column<Fund>[] = [
		{
			key: 'nom_fond',
			header: 'Nom du fonds',
			width: '5fr',
			sortable: true,
			render: (fund: Fund) => (
				<div className="flex items-center gap-4">
					<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-sm group-hover:shadow-md transition-shadow">
						{fund.nom_fond?.charAt(0)?.toUpperCase() || 'F'}
					</div>
					<span className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors truncate">
						{fund.nom_fond}
					</span>
				</div>
			),
		},
		{
			key: 'pays',
			header: 'Pays',
			width: '3fr',
			sortable: true,
			render: (fund: Fund) => (
				<span className="text-gray-600">{fund.pays}</span>
			),
		},
		{
			key: 'societe_gestion',
			header: 'Société de gestion',
			width: '4fr',
			sortable: true,
			render: (fund: Fund) => (
				<span className="text-gray-600 truncate">{fund.societe_gestion}</span>
			),
		},
	];

	// Chargement initial des données
	useEffect(() => {
		async function fetchInitialData() {
			setIsLoading(true);
			try {
				const [paysData, societeData, fondsData] = await Promise.all([
					fundsService.getPays(),
					fundsService.getSocietes(),
					fundsService.search(),
				]);

				setOptionsPays(
					paysData?.data?.paysOptions?.map((p: any) => ({
						value: p.value,
						label: p.label,
					})) || [],
				);

				setOptionsSociete(
					societeData?.data?.societes?.map((s: any) => ({
						value: s.nom,
						label: s.nom,
					})) || [],
				);

				setFundsOptions(
					fondsData?.data?.funds?.map((f: any) => ({
						value: f.value,
						label: f.label,
					})) || [],
				);

				const responseData = await fundsService.listOpcvm();

				if (responseData?.code === 200) {
					setFunds(responseData);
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
			const selectedValues = selectedFunds.map(option => option?.value);
			const responseData = await fundsService.listOpcvmWithFilters(
				selectedValues.join(','),
				selectedPays?.value || '',
				selectedSociete?.value || '',
			);

			if (responseData?.code === 200) {
				setFunds(responseData);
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
	}, [selectedFunds, selectedPays, selectedSociete]);

	// Fonction de tri
	const handleSort = useCallback(
		(key: string) => {
			const direction =
				sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc';
			setSortConfig({ key, direction });

			if (funds?.data?.fonds) {
				const sorted = [...funds.data.fonds].sort((a, b) => {
					const aVal = (a as Record<string, any>)[key] || '';
					const bVal = (b as Record<string, any>)[key] || '';
					if (aVal < bVal) return direction === 'asc' ? -1 : 1;
					if (aVal > bVal) return direction === 'asc' ? 1 : -1;
					return 0;
				});
				setFunds({ ...funds, data: { fonds: sorted } });
			}
		},
		[funds, sortConfig],
	);

	// Recharger toutes les données (sans filtres)
	const reloadAllData = useCallback(async () => {
		setIsLoading(true);
		try {
			const responseData = await fundsService.listOpcvm();
			if (responseData?.code === 200) {
				setFunds(responseData);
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
			let newSociete = selectedSociete;
			let newFunds = selectedFunds;

			if (type === 'pays') {
				setSelectedPays(null);
				newPays = null;
			} else if (type === 'societe') {
				setSelectedSociete(null);
				newSociete = null;
			} else if (type === 'fonds') {
				setSelectedFunds([]);
				newFunds = [];
			}

			const hasFilters = newPays || newSociete || newFunds.length > 0;
			if (!hasFilters) {
				await reloadAllData();
			} else {
				setIsLoading(true);
				try {
					const selectedValues = newFunds.map(option => option?.value);
					const responseData = await fundsService.listOpcvmWithFilters(
						selectedValues.join(','),
						newPays?.value || '',
						newSociete?.value || '',
					);
					if (responseData?.code === 200) {
						setFunds(responseData);
						setCurrentPage(1);
					}
				} catch (err) {
					console.error('Erreur recherche:', err);
				} finally {
					setIsLoading(false);
				}
			}
		},
		[selectedPays, selectedSociete, selectedFunds, reloadAllData, setSelectedPays, setSelectedSociete, setSelectedFunds],
	);

	// Réinitialiser tous les filtres
	const clearAllFilters = useCallback(async () => {
		clearAll();
		await reloadAllData();
	}, [clearAll, reloadAllData]);

	// Calculs de pagination
	const totalItems = funds?.data?.fonds?.length || 0;
	const totalPages = Math.ceil(totalItems / itemsPerPage);
	const paginatedFunds =
		funds?.data?.fonds?.slice(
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
								Fonds
							</h1>
							<p className="text-gray-500 mt-1">
								Explorez notre catalogue de fonds d&apos;investissement
							</p>
						</div>
					</div>

					{/* Tabs */}
					<div className="flex gap-8 mb-8 border-b border-gray-200">
						<button className="pb-4 text-gray-900 border-b-2 border-indigo-600 font-semibold">
							Recherche
						</button>
						<Link
							href="/Fundmanager/recherche"
							className="pb-4 text-gray-500 hover:text-gray-900 transition-colors font-medium"
						>
							Sociétés de gestion
						</Link>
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

							{selectedSociete && (
								<FilterTag
									label="Société"
									value={selectedSociete.value}
									icon="🏛️"
									variant="purple"
									onRemove={() => removeFilter('societe')}
								/>
							)}

							{selectedFunds.length > 0 && (
								<FilterTag
									label="Fonds"
									value={`${selectedFunds.length} fonds`}
									icon="📊"
									variant="green"
									onRemove={() => removeFilter('fonds')}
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
					<DataTable<Fund>
						columns={columns}
						data={paginatedFunds}
						isLoading={isLoading}
						sortConfig={sortConfig}
						onSort={handleSort}
						getRowKey={fund => fund.id}
						getRowLink={fund => `/Opcvm/${fund.id}`}
						emptyTitle="Aucun fonds trouvé"
						emptyDescription="Essayez de modifier vos critères de recherche"
						loadingText="Chargement des fonds..."
					/>

					{/* Pagination */}
					{paginatedFunds.length > 0 && (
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