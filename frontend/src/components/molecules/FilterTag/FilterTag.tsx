'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface FilterTagProps {
	label: string;
	value: string;
	icon?: React.ReactNode;
	variant?: 'blue' | 'purple' | 'green' | 'orange' | 'red' | 'gray';
	onRemove?: () => void;
	className?: string;
}

const variantClasses = {
	blue: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100',
	purple: 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100',
	green: 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100',
	orange: 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100',
	red: 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100',
	gray: 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100',
};

export function FilterTag({
	label,
	value,
	icon,
	variant = 'gray',
	onRemove,
	className,
}: FilterTagProps) {
	return (
		<span
			className={cn(
				'inline-flex items-center gap-2 px-4 py-2 rounded-xl border font-medium text-sm transition-colors',
				variantClasses[variant],
				className,
			)}
		>
			{icon && <span className="flex-shrink-0">{icon}</span>}
			<span className="truncate max-w-[200px]">{value}</span>
			{onRemove && (
				<button
					onClick={onRemove}
					className="ml-1 hover:opacity-70 transition-opacity"
					aria-label={`Supprimer le filtre ${label}`}
				>
					<svg
						className="w-4 h-4"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M6 18L18 6M6 6l12 12"
						/>
					</svg>
				</button>
			)}
		</span>
	);
}
