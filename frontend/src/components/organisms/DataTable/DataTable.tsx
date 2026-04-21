'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface Column<T> {
	key: string;
	header: string;
	width?: string;
	sortable?: boolean;
	render?: (item: T) => React.ReactNode;
}

export interface SortConfig {
	key: string;
	direction: 'asc' | 'desc';
}

interface DataTableProps<T> {
	columns: Column<T>[];
	data: T[];
	isLoading?: boolean;
	sortConfig?: SortConfig;
	onSort?: (key: string) => void;
	getRowLink?: (item: T) => string;
	getRowKey: (item: T) => string | number;
	emptyIcon?: React.ReactNode;
	emptyTitle?: string;
	emptyDescription?: string;
	loadingText?: string;
	className?: string;
}

export function DataTable<T>({
	columns,
	data,
	isLoading = false,
	sortConfig,
	onSort,
	getRowLink,
	getRowKey,
	emptyIcon,
	emptyTitle = 'Aucune donnée',
	emptyDescription = 'Aucun élément à afficher',
	loadingText = 'Chargement...',
	className,
}: DataTableProps<T>) {
	const renderSortIndicator = (key: string) => {
		if (sortConfig?.key !== key) return null;
		return (
			<span className="text-indigo-600">
				{sortConfig.direction === 'asc' ? '↑' : '↓'}
			</span>
		);
	};

	const renderContent = () => {
		if (isLoading) {
			return (
				<div className="flex items-center justify-center py-20">
					<div className="flex flex-col items-center gap-3">
						<div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600" />
						<span className="text-gray-500 text-sm">{loadingText}</span>
					</div>
				</div>
			);
		}

		if (data.length === 0) {
			return (
				<div className="flex flex-col items-center justify-center py-20 text-gray-400">
					{emptyIcon || (
						<svg
							className="w-20 h-20 mb-4 text-gray-200"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={1}
								d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
							/>
						</svg>
					)}
					<p className="text-lg font-semibold text-gray-600">{emptyTitle}</p>
					<p className="text-sm mt-1 text-gray-400">{emptyDescription}</p>
				</div>
			);
		}

		return (
			<div className="divide-y divide-gray-100">
				{data.map(item => {
					const rowKey = getRowKey(item);
					const rowLink = getRowLink?.(item);

					const rowContent = (
						<div
							className={cn(
								'grid gap-4 px-6 py-4 transition-colors',
								rowLink && 'hover:bg-indigo-50/50 cursor-pointer group',
							)}
							style={{
								gridTemplateColumns: columns
									.map(col => col.width || '1fr')
									.join(' '),
							}}
						>
							{columns.map(column => (
								<div key={column.key} className="flex items-center">
									{column.render
										? column.render(item)
										: String((item as Record<string, any>)[column.key] || '')}
								</div>
							))}
						</div>
					);

					if (rowLink) {
						return (
							<Link key={rowKey} href={rowLink} className="block">
								{rowContent}
							</Link>
						);
					}

					return <div key={rowKey}>{rowContent}</div>;
				})}
			</div>
		);
	};

	return (
		<div
			className={cn(
				'bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm',
				className,
			)}
		>
			{/* Table Header */}
			<div
				className="grid gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200"
				style={{
					gridTemplateColumns: columns.map(col => col.width || '1fr').join(' '),
				}}
			>
				{columns.map(column => (
					<div
						key={column.key}
						className={cn(
							'flex items-center gap-2 text-gray-600 font-semibold text-sm',
							column.sortable && onSort && 'cursor-pointer hover:text-indigo-600 transition-colors',
						)}
						onClick={() => column.sortable && onSort?.(column.key)}
					>
						{column.header}
						{column.sortable && renderSortIndicator(column.key)}
					</div>
				))}
			</div>

			{/* Table Body */}
			{renderContent()}
		</div>
	);
}
