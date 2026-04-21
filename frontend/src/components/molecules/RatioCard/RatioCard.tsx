'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface RatioItem {
	label: string;
	value: number | string | null | undefined;
	description?: string;
}

interface RatioCardProps {
	items: RatioItem[];
	title: string;
	icon?: React.ReactNode;
	columns?: 2 | 3 | 4;
	className?: string;
}

const formatRatio = (value: number | string | null | undefined): string => {
	if (value === null || value === undefined || value === '') return 'N/A';
	const num = typeof value === 'string' ? parseFloat(value) : value;
	if (isNaN(num)) return 'N/A';
	return num.toFixed(2);
};

export function RatioCard({ items, title, icon, columns = 3, className }: RatioCardProps) {
	const gridCols = {
		2: 'grid-cols-2',
		3: 'grid-cols-2 sm:grid-cols-3',
		4: 'grid-cols-2 sm:grid-cols-4',
	};

	return (
		<div className={cn('bg-white rounded-2xl border border-gray-200 shadow-sm', className)}>
			<div className="p-4 border-b border-gray-100">
				<div className="flex items-center gap-3">
					{icon || (
						<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
							<svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
							</svg>
						</div>
					)}
					<h3 className="text-sm font-semibold text-gray-900">{title}</h3>
				</div>
			</div>
			<div className="p-4">
				<div className={cn('grid gap-3', gridCols[columns])}>
					{items.map((item, index) => (
						<div
							key={index}
							className="p-3 bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-xl border border-gray-100"
						>
							<span className="text-xs font-medium text-gray-500 block mb-1">
								{item.label}
							</span>
							<span className="text-lg font-bold text-gray-900">
								{formatRatio(item.value)}
							</span>
							{item.description && (
								<p className="text-[10px] text-gray-400 mt-1">{item.description}</p>
							)}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
