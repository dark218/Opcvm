'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface SRRIIndicatorProps {
	volatility: number;
	className?: string;
}

const determineClasseSRRI = (volatilite: number): number => {
	if (volatilite < 0.5) return 1;
	if (volatilite >= 0.5 && volatilite < 2) return 2;
	if (volatilite >= 2 && volatilite < 5) return 3;
	if (volatilite >= 5 && volatilite < 10) return 4;
	if (volatilite >= 10 && volatilite < 15) return 5;
	if (volatilite >= 15 && volatilite < 25) return 6;
	if (volatilite >= 25) return 7;
	return 1;
};

const srriColors = [
	'bg-emerald-500',
	'bg-green-500',
	'bg-lime-500',
	'bg-yellow-500',
	'bg-orange-500',
	'bg-red-400',
	'bg-red-600',
];

const srriLabels = ['Très faible', 'Faible', 'Modéré-', 'Modéré', 'Modéré+', 'Élevé', 'Très élevé'];

export function SRRIIndicator({ volatility, className }: SRRIIndicatorProps) {
	const selectedIndex = determineClasseSRRI(volatility);

	return (
		<div className={cn('', className)}>
			<div className="flex items-center justify-between mb-2">
				<span className="text-xs font-medium text-gray-500">Risque faible</span>
				<span className="text-xs font-medium text-gray-500">Risque élevé</span>
			</div>
			<div className="flex gap-1">
				{[1, 2, 3, 4, 5, 6, 7].map(level => (
					<div
						key={level}
						className={cn(
							'relative flex-1 h-8 rounded-lg flex items-center justify-center transition-all duration-300',
							srriColors[level - 1],
							selectedIndex === level
								? 'ring-2 ring-offset-2 ring-indigo-500 scale-110 z-10 shadow-lg'
								: 'opacity-60',
						)}
					>
						<span
							className={cn(
								'text-xs font-bold text-white',
								selectedIndex === level && 'text-sm',
							)}
						>
							{level}
						</span>
					</div>
				))}
			</div>
			<div className="mt-2 text-center">
				<span className="text-sm font-semibold text-gray-700">
					Niveau {selectedIndex}: {srriLabels[selectedIndex - 1]}
				</span>
				<p className="text-xs text-gray-500 mt-0.5">
					Volatilité: {volatility?.toFixed(2) || 'N/A'}%
				</p>
			</div>
		</div>
	);
}
