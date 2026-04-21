'use client';

import React, { useRef, useEffect, useState } from 'react';
import Select from 'react-select';
import { cn } from '@/lib/utils';

export interface FilterOption {
	value: string;
	label: string;
}

export interface FilterConfig {
	id: string;
	label: string;
	icon: React.ReactNode;
	iconBgColor: string;
	type: 'radio' | 'multi-select';
	options: FilterOption[];
}

interface FilterPanelProps {
	filters: FilterConfig[];
	selectedValues: Record<string, FilterOption | FilterOption[] | null>;
	onFilterChange: (filterId: string, value: FilterOption | FilterOption[] | null) => void;
	onApply: () => void;
	isOpen: boolean;
	onClose: () => void;
	className?: string;
}

// Styles personnalisés pour react-select
const selectStyles = {
	control: (base: any, state: any) => ({
		...base,
		backgroundColor: '#fff',
		borderColor: state.isFocused ? '#6366f1' : '#e5e7eb',
		borderRadius: '12px',
		padding: '4px 8px',
		boxShadow: state.isFocused ? '0 0 0 3px rgba(99, 102, 241, 0.1)' : 'none',
		'&:hover': { borderColor: '#6366f1' },
		minHeight: '44px',
	}),
	menu: (base: any) => ({
		...base,
		backgroundColor: '#fff',
		borderRadius: '12px',
		border: '1px solid #e5e7eb',
		boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
		overflow: 'hidden',
	}),
	option: (base: any, state: any) => ({
		...base,
		backgroundColor: state.isSelected
			? '#6366f1'
			: state.isFocused
				? '#f3f4f6'
				: 'transparent',
		color: state.isSelected ? '#fff' : '#1f2937',
		padding: '12px 16px',
		cursor: 'pointer',
	}),
	singleValue: (base: any) => ({ ...base, color: '#1f2937' }),
	multiValue: (base: any) => ({
		...base,
		backgroundColor: '#e0e7ff',
		borderRadius: '6px',
	}),
	multiValueLabel: (base: any) => ({
		...base,
		color: '#4338ca',
		padding: '4px 8px',
	}),
	multiValueRemove: (base: any) => ({
		...base,
		color: '#4338ca',
		'&:hover': { backgroundColor: '#c7d2fe', color: '#4338ca' },
	}),
	input: (base: any) => ({ ...base, color: '#1f2937' }),
	placeholder: (base: any) => ({ ...base, color: '#9ca3af' }),
	indicatorSeparator: () => ({ display: 'none' }),
	dropdownIndicator: (base: any) => ({ ...base, color: '#9ca3af' }),
};

export function FilterPanel({
	filters,
	selectedValues,
	onFilterChange,
	onApply,
	isOpen,
	onClose,
	className,
}: FilterPanelProps) {
	const panelRef = useRef<HTMLDivElement>(null);
	const [activeFilterId, setActiveFilterId] = useState<string | null>(null);

	// Fermer le panel quand on clique ailleurs
	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
				onClose();
			}
		}

		if (isOpen) {
			document.addEventListener('mousedown', handleClickOutside);
			return () => document.removeEventListener('mousedown', handleClickOutside);
		}
	}, [isOpen, onClose]);

	// Reset active filter when panel closes
	useEffect(() => {
		if (!isOpen) {
			setActiveFilterId(null);
		}
	}, [isOpen]);

	if (!isOpen) return null;

	const activeFilter = filters.find(f => f.id === activeFilterId);

	return (
		<div
			ref={panelRef}
			className={cn(
				'absolute top-full left-0 mt-2 w-[480px] bg-white rounded-2xl border border-gray-200 shadow-2xl z-50 overflow-hidden',
				className,
			)}
		>
			<div className="flex min-h-[320px]">
				{/* Filter Types - Left Panel */}
				<div className="w-48 bg-gray-50 border-r border-gray-200">
					<div className="p-3 border-b border-gray-200">
						<span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
							Filtres
						</span>
					</div>

					{filters.map(filter => (
						<button
							key={filter.id}
							onClick={() => setActiveFilterId(filter.id)}
							className={cn(
								'w-full flex items-center justify-between px-4 py-3 text-left transition-colors',
								activeFilterId === filter.id
									? 'bg-white text-indigo-600 border-r-2 border-indigo-600'
									: 'hover:bg-gray-100 text-gray-700',
							)}
						>
							<div className="flex items-center gap-3">
								<span
									className={cn(
										'w-8 h-8 flex items-center justify-center rounded-lg',
										filter.iconBgColor,
									)}
								>
									{filter.icon}
								</span>
								<span className="font-medium">{filter.label}</span>
							</div>
							<svg
								className="w-4 h-4 text-gray-400"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M9 5l7 7-7 7"
								/>
							</svg>
						</button>
					))}
				</div>

				{/* Filter Options - Right Panel */}
				<div className="flex-1 flex flex-col">
					{activeFilter && (
						<div className="p-3 border-b border-gray-200 flex items-center justify-between">
							<span className="text-sm font-semibold text-gray-700">
								{activeFilter.type === 'multi-select'
									? `Rechercher des ${activeFilter.label.toLowerCase()}`
									: `Sélectionner un(e) ${activeFilter.label.toLowerCase()}`}
							</span>
							<div className="flex gap-2 text-xs">
								<button className="text-indigo-600 hover:text-indigo-800 font-medium">
									Tout
								</button>
								<span className="text-gray-300">|</span>
								<button
									className="text-gray-500 hover:text-gray-700"
									onClick={() => onFilterChange(activeFilter.id, null)}
								>
									Aucun
								</button>
							</div>
						</div>
					)}

					<div className="flex-1 overflow-y-auto p-3">
						{activeFilter ? (
							activeFilter.type === 'radio' ? (
								<div className="space-y-1 max-h-[240px] overflow-y-auto pr-1">
									{activeFilter.options.map(option => {
										const currentValue = selectedValues[activeFilter.id] as
											| FilterOption
											| null;
										const isSelected =
											currentValue?.value === option.value;

										return (
											<label
												key={option.value}
												className={cn(
													'flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors',
													isSelected
														? 'bg-indigo-50 text-indigo-700'
														: 'hover:bg-gray-50 text-gray-700',
												)}
											>
												<input
													type="radio"
													name={activeFilter.id}
													checked={isSelected}
													onChange={() =>
														onFilterChange(activeFilter.id, option)
													}
													className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
												/>
												<span className="font-medium text-sm">
													{option.label}
												</span>
											</label>
										);
									})}
								</div>
							) : (
								<div>
									<Select
										options={activeFilter.options}
										isMulti
										isSearchable
										value={
											selectedValues[activeFilter.id] as
												| FilterOption[]
												| null
										}
										onChange={newValue =>
											onFilterChange(
												activeFilter.id,
												newValue as FilterOption[],
											)
										}
										styles={selectStyles}
										placeholder={`Tapez pour rechercher...`}
										noOptionsMessage={() => 'Aucun résultat trouvé'}
									/>
									{Array.isArray(selectedValues[activeFilter.id]) &&
										(selectedValues[activeFilter.id] as FilterOption[])
											.length > 0 && (
											<p className="mt-3 text-sm text-gray-500">
												{
													(
														selectedValues[
															activeFilter.id
														] as FilterOption[]
													).length
												}{' '}
												élément(s) sélectionné(s)
											</p>
										)}
								</div>
							)
						) : (
							<div className="flex flex-col items-center justify-center h-full text-gray-400 py-12">
								<svg
									className="w-12 h-12 mb-3 opacity-50"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={1.5}
										d="M8 16l2.879-2.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242zM21 12a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
								<p className="text-sm font-medium">Sélectionnez un filtre</p>
								<p className="text-xs mt-1">pour affiner votre recherche</p>
							</div>
						)}
					</div>

					{/* Apply Button */}
					<div className="border-t border-gray-200 p-4 bg-gray-50">
						<button
							onClick={() => {
								onApply();
								onClose();
							}}
							className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors font-semibold shadow-sm"
						>
							Appliquer les filtres
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
