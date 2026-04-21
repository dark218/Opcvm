'use client';

import React from 'react';

interface PerformanceRow {
	label: string;
	fundValue: number | string | null | undefined;
	categoryValue?: number | string | null | undefined;
}

interface PerformanceTableProps {
	rows: PerformanceRow[];
	fundHeader?: string;
	categoryHeader?: string;
}

function formatValue(value: number | string | null | undefined): string {
	if (value === null || value === undefined) return '-';
	const num = typeof value === 'string' ? parseFloat(value) : value;
	if (isNaN(num)) return '-';
	return num.toFixed(2) + ' %';
}

function getValueColor(value: number | string | null | undefined): string {
	if (value === null || value === undefined) return 'text-gray-500';
	const num = typeof value === 'string' ? parseFloat(value) : value;
	if (isNaN(num)) return 'text-gray-500';
	return num < 0 ? 'text-red-500' : 'text-emerald-600';
}

export function PerformanceTable({
	rows,
	fundHeader = 'Fonds',
	categoryHeader = 'Catégorie',
}: PerformanceTableProps) {
	return (
		<div>
			{/* Header */}
			<div className="grid grid-cols-12 gap-2 mb-2 pb-2 border-b border-gray-200">
				<span className="col-span-5 text-xs font-semibold text-gray-600">Période</span>
				<span className="col-span-4 text-xs font-semibold text-gray-700 text-right">
					{fundHeader}
				</span>
				<span className="col-span-3 text-xs font-semibold text-gray-700 text-right">
					{categoryHeader}
				</span>
			</div>

			{/* Rows */}
			<div className="space-y-1">
				{rows.map((row, index) => (
					<div
						key={index}
						className="grid grid-cols-12 gap-2 items-center py-1.5 px-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
					>
						<span className="col-span-5 text-xs text-gray-600">{row.label}</span>
						<span className={`col-span-4 text-xs font-bold text-right ${getValueColor(row.fundValue)}`}>
							{formatValue(row.fundValue)}
						</span>
						<span className={`col-span-3 text-xs font-medium text-right ${getValueColor(row.categoryValue)}`}>
							{formatValue(row.categoryValue)}
						</span>
					</div>
				))}
			</div>
		</div>
	);
}
