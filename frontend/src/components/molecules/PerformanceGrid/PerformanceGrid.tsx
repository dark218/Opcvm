'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface PerformanceItem {
	label: string;
	value: number | string | null | undefined;
	rank?: { current: number; total: number };
}

interface PerformanceGridProps {
	items: PerformanceItem[];
	title: string;
	icon?: React.ReactNode;
	className?: string;
}

const formatPerformance = (value: number | string | null | undefined): string => {
	if (value === null || value === undefined || value === '') return 'N/A';
	const num = typeof value === 'string' ? parseFloat(value) : value;
	if (isNaN(num)) return 'N/A';
	return `${num >= 0 ? '+' : ''}${num.toFixed(2)}%`;
};

const getPerformanceColor = (value: number | string | null | undefined): string => {
	if (value === null || value === undefined || value === '') return 'text-gray-500';
	const num = typeof value === 'string' ? parseFloat(value) : value;
	if (isNaN(num)) return 'text-gray-500';
	if (num > 0) return 'text-emerald-600';
	if (num < 0) return 'text-red-500';
	return 'text-gray-600';
};

const getQuartileColor = (rank: number, total: number): string => {
	const quartile = Math.ceil((rank / total) * 4);
	switch (quartile) {
		case 1:
			return 'bg-emerald-500';
		case 2:
			return 'bg-lime-500';
		case 3:
			return 'bg-orange-500';
		case 4:
			return 'bg-red-500';
		default:
			return 'bg-gray-400';
	}
};

export function PerformanceGrid({ items, title, icon, className }: PerformanceGridProps) {
	return (
		<div className={cn('bg-white rounded-2xl border border-gray-200 shadow-sm', className)}>
			<div className="p-4 border-b border-gray-100">
				<div className="flex items-center gap-3">
					{icon || (
						<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
							<svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
							</svg>
						</div>
					)}
					<h3 className="text-sm font-semibold text-gray-900">{title}</h3>
				</div>
			</div>
			<div className="p-4">
				<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
					{items.map((item, index) => (
						<div
							key={index}
							className="relative p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
						>
							<span className="text-xs font-medium text-gray-500 block mb-1">
								{item.label}
							</span>
							<span className={cn('text-lg font-bold', getPerformanceColor(item.value))}>
								{formatPerformance(item.value)}
							</span>
							{item.rank && (
								<div className="mt-2 flex items-center gap-2">
									<div className={cn('w-2 h-2 rounded-full', getQuartileColor(item.rank.current, item.rank.total))} />
									<span className="text-[10px] text-gray-400">
										{item.rank.current}/{item.rank.total}
									</span>
								</div>
							)}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
