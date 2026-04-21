'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface PaginationProps {
	currentPage: number;
	totalPages: number;
	totalItems?: number;
	itemsPerPage?: number;
	itemsPerPageOptions?: number[];
	onPageChange: (page: number) => void;
	onItemsPerPageChange?: (itemsPerPage: number) => void;
	showItemsPerPage?: boolean;
	showTotalItems?: boolean;
	className?: string;
}

export function Pagination({
	currentPage,
	totalPages,
	totalItems,
	itemsPerPage = 20,
	itemsPerPageOptions = [20, 50, 100],
	onPageChange,
	onItemsPerPageChange,
	showItemsPerPage = true,
	showTotalItems = true,
	className,
}: PaginationProps) {
	// Calculate visible page numbers
	const getPageNumbers = () => {
		const pages: number[] = [];
		const maxVisible = 5;

		if (totalPages <= maxVisible) {
			for (let i = 1; i <= totalPages; i++) {
				pages.push(i);
			}
		} else if (currentPage <= 3) {
			for (let i = 1; i <= maxVisible; i++) {
				pages.push(i);
			}
		} else if (currentPage >= totalPages - 2) {
			for (let i = totalPages - maxVisible + 1; i <= totalPages; i++) {
				pages.push(i);
			}
		} else {
			for (let i = currentPage - 2; i <= currentPage + 2; i++) {
				pages.push(i);
			}
		}

		return pages;
	};

	return (
		<div
			className={cn(
				'flex flex-col sm:flex-row items-center justify-between gap-4',
				className,
			)}
		>
			{/* Left: Total items and items per page */}
			<div className="flex items-center gap-4">
				{showTotalItems && totalItems !== undefined && (
					<span className="text-gray-600 text-sm font-medium">
						{totalItems} résultat(s)
					</span>
				)}

				{showItemsPerPage && onItemsPerPageChange && (
					<select
						value={itemsPerPage}
						onChange={e => {
							onItemsPerPageChange(Number(e.target.value));
							onPageChange(1);
						}}
						className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-gray-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
					>
						{itemsPerPageOptions.map(option => (
							<option key={option} value={option}>
								{option} par page
							</option>
						))}
					</select>
				)}
			</div>

			{/* Right: Page navigation */}
			<div className="flex items-center gap-2">
				{/* Previous button */}
				<button
					onClick={() => onPageChange(Math.max(1, currentPage - 1))}
					disabled={currentPage === 1}
					className={cn(
						'px-4 py-2 rounded-xl transition-colors border font-medium text-sm',
						currentPage === 1
							? 'opacity-50 cursor-not-allowed bg-gray-50 border-gray-200 text-gray-400'
							: 'bg-white hover:bg-gray-50 border-gray-200 text-gray-700',
					)}
				>
					← Précédent
				</button>

				{/* Page numbers */}
				<div className="flex items-center gap-1">
					{getPageNumbers().map(pageNum => (
						<button
							key={pageNum}
							onClick={() => onPageChange(pageNum)}
							className={cn(
								'w-10 h-10 rounded-xl text-sm font-medium transition-colors',
								currentPage === pageNum
									? 'bg-indigo-600 text-white shadow-sm'
									: 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200',
							)}
						>
							{pageNum}
						</button>
					))}
				</div>

				{/* Next button */}
				<button
					onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
					disabled={currentPage === totalPages}
					className={cn(
						'px-4 py-2 rounded-xl transition-colors border font-medium text-sm',
						currentPage === totalPages
							? 'opacity-50 cursor-not-allowed bg-gray-50 border-gray-200 text-gray-400'
							: 'bg-white hover:bg-gray-50 border-gray-200 text-gray-700',
					)}
				>
					Suivant →
				</button>
			</div>
		</div>
	);
}