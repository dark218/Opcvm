'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface InfoItem {
	icon: React.ReactNode;
	iconBg: string;
	label: string;
	value: string | React.ReactNode;
	link?: string;
}

interface FundInfoGridProps {
	items: InfoItem[];
	className?: string;
}

export function FundInfoGrid({ items, className }: FundInfoGridProps) {
	return (
		<div className={cn('grid grid-cols-1 sm:grid-cols-2 gap-3', className)}>
			{items.map((item, index) => (
				<div
					key={index}
					className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
				>
					<div
						className={cn(
							'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
							item.iconBg,
						)}
					>
						{item.icon}
					</div>
					<div className="flex-1 min-w-0">
						<span className="text-xs font-medium text-gray-500">{item.label}</span>
						{item.link ? (
							<Link
								href={item.link}
								className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 no-underline block truncate"
							>
								{item.value}
							</Link>
						) : (
							<p className="text-sm font-semibold text-gray-900 truncate">{item.value}</p>
						)}
					</div>
				</div>
			))}
		</div>
	);
}
