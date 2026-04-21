'use client';

import React from 'react';

interface SectionCardProps {
	title: string;
	subtitle?: string;
	children: React.ReactNode;
	className?: string;
	headerRight?: React.ReactNode;
}

export function SectionCard({
	title,
	subtitle,
	children,
	className = '',
	headerRight,
}: SectionCardProps) {
	return (
		<div className={`bg-white rounded-2xl border border-gray-200 shadow-sm ${className}`}>
			<div className="px-6 py-4 border-b border-gray-100">
				<div className="flex items-center justify-between">
					<div>
						<h2 className="text-lg font-semibold text-gray-900">{title}</h2>
						{subtitle && (
							<p className="text-sm text-gray-500 mt-1">{subtitle}</p>
						)}
					</div>
					{headerRight && <div>{headerRight}</div>}
				</div>
			</div>
			<div className="p-6">{children}</div>
		</div>
	);
}
