'use client';

import React from 'react';

interface IndicatorItem {
	label: string;
	value: number | string | null | undefined;
	suffix?: string;
	rank?: number;
	total?: number;
}

interface IndicatorsListProps {
	items: IndicatorItem[];
	showRating?: boolean;
}

function formatValue(value: number | string | null | undefined, suffix: string = ''): string {
	if (value === null || value === undefined) return '-';
	const num = typeof value === 'string' ? parseFloat(value) : value;
	if (isNaN(num)) return '-';
	return num.toFixed(2) + suffix;
}

function getNotationClasses(rank: number | undefined, total: number | undefined): string[] {
	if (!rank || !total) return ['bg-gray-200', 'bg-gray-200', 'bg-gray-200', 'bg-gray-200', 'bg-gray-200'];
	const note = Math.ceil((rank / total) * 5);
	return Array(5)
		.fill('bg-gray-200')
		.map((_, i) => (i < 5 - note + 1 ? 'bg-emerald-500' : 'bg-gray-200'));
}

function getEstimationText(note: number): string {
	const texts: Record<number, string> = {
		1: 'Excellent',
		2: 'Bon',
		3: 'Moyen',
		4: 'Faible',
		5: 'Mauvais',
	};
	return texts[note] || '-';
}

export function IndicatorsList({ items, showRating = true }: IndicatorsListProps) {
	return (
		<div className="space-y-3">
			{items.map((item, idx) => (
				<div
					key={idx}
					className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
				>
					<span className="text-sm font-medium text-gray-700">{item.label}</span>
					<div className="flex items-center gap-3">
						<span className="text-sm font-bold text-gray-900">
							{formatValue(item.value, item.suffix)}
						</span>
						{showRating && item.rank !== undefined && item.total !== undefined && (
							<>
								<div className="flex gap-1">
									{getNotationClasses(item.rank, item.total).map((className, index) => (
										<div key={index} className={`w-2 h-2 rounded-full ${className}`} />
									))}
								</div>
								<span className="text-xs px-2 py-1 rounded-full bg-gray-200 text-gray-600 font-medium">
									{getEstimationText(Math.ceil((item.rank / item.total) * 5))}
								</span>
							</>
						)}
					</div>
				</div>
			))}
		</div>
	);
}
