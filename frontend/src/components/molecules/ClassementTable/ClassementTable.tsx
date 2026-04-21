'use client';

import React from 'react';

interface ClassementRow {
	label: string;
	rank: number | undefined;
	total: number | undefined;
}

interface ClassementTableProps {
	rows: ClassementRow[];
}

function getQuartile(rank: number | undefined, total: number | undefined): number | null {
	if (rank === undefined || total === undefined || rank === 0 || total === 0) return null;
	return Math.ceil((rank / total) * 4);
}

function QuartileIndicator({ rank, total }: { rank: number | undefined; total: number | undefined }) {
	const quartile = getQuartile(rank, total);
	if (quartile === null) return <span className="text-gray-400">-</span>;

	return (
		<div className="flex gap-0.5">
			{[4, 3, 2, 1].map(index => (
				<div
					key={index}
					className={`w-2.5 h-2.5 rounded-sm ${
						index + 1 > quartile ? 'bg-emerald-500' : 'bg-gray-200'
					}`}
				/>
			))}
		</div>
	);
}

export function ClassementTable({ rows }: ClassementTableProps) {
	return (
		<div>
			{/* Header */}
			<div className="grid grid-cols-12 gap-2 mb-2 pb-2 border-b border-gray-100">
				<span className="col-span-3 text-xs font-medium text-gray-500">Période</span>
				<span className="col-span-4 text-xs font-semibold text-gray-700 text-center">Rang</span>
				<span className="col-span-2 text-xs font-semibold text-gray-700 text-center">Q</span>
				<span className="col-span-3 text-xs font-semibold text-gray-700 text-right"></span>
			</div>

			{/* Rows */}
			<div className="space-y-1.5">
				{rows.map((row, index) => {
					const quartile = getQuartile(row.rank, row.total);
					const rankDisplay =
						row.rank === undefined || row.rank === 0
							? '-'
							: `${row.rank} / ${row.total}`;

					return (
						<div
							key={index}
							className="grid grid-cols-12 gap-2 items-center py-2 px-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
						>
							<span className="col-span-3 text-xs text-gray-600 font-medium">
								{row.label}
							</span>
							<span className="col-span-4 text-xs font-bold text-gray-900 text-center">
								{rankDisplay}
							</span>
							<span className="col-span-2 text-xs font-bold text-indigo-600 text-center">
								{quartile ?? '-'}
							</span>
							<div className="col-span-3 flex justify-end">
								<QuartileIndicator rank={row.rank} total={row.total} />
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
}
