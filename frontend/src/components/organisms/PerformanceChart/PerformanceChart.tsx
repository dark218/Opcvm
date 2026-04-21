'use client';

import React, { useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { cn } from '@/lib/utils';

interface ChartData {
	name: string;
	y: number;
	InRef?: number;
}

interface PerformanceChartProps {
	data: ChartData[];
	fundName: string;
	benchmarkName?: string;
	selectedPeriod: string;
	onPeriodChange: (period: string) => void;
	className?: string;
}

const periods = [
	{ value: '1 year', label: '1 An' },
	{ value: '3 years', label: '3 Ans' },
	{ value: '5 years', label: '5 Ans' },
	{ value: 'all', label: 'Tout' },
];

export function PerformanceChart({
	data,
	fundName,
	benchmarkName,
	selectedPeriod,
	onPeriodChange,
	className,
}: PerformanceChartProps) {
	useEffect(() => {
		Highcharts.setOptions({
			credits: { enabled: false },
		});
	}, []);

	const xAxisCategories = data.map(item => {
		const date = new Date(item.name);
		if (selectedPeriod === '1 year') {
			return date.toLocaleString('default', { month: 'short' });
		}
		return date.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
	});

	const chartOptions = {
		chart: {
			type: 'areaspline',
			height: 320,
			style: {
				fontFamily: 'Inter, system-ui, sans-serif',
			},
			backgroundColor: 'transparent',
		},
		title: {
			text: null,
		},
		xAxis: {
			categories: xAxisCategories,
			labels: {
				style: { color: '#6b7280', fontSize: '10px' },
				rotation: -45,
			},
			lineColor: '#e5e7eb',
			tickColor: '#e5e7eb',
		},
		yAxis: {
			title: { text: null },
			labels: {
				style: { color: '#6b7280', fontSize: '10px' },
				formatter: function (this: { value: number }) {
					return this.value?.toFixed(0);
				},
			},
			gridLineColor: '#f3f4f6',
		},
		legend: {
			align: 'center',
			verticalAlign: 'bottom',
			itemStyle: { color: '#374151', fontWeight: '500' },
		},
		tooltip: {
			shared: true,
			backgroundColor: '#1e293b',
			borderColor: '#6366f1',
			style: { color: '#fff' },
			borderRadius: 12,
		},
		plotOptions: {
			areaspline: {
				fillOpacity: 0.1,
				lineWidth: 2,
				marker: {
					enabled: false,
					radius: 3,
				},
			},
		},
		series: [
			{
				name: fundName || 'Fonds',
				data: data.map(item => item.y),
				color: '#6366f1',
				fillColor: {
					linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
					stops: [
						[0, 'rgba(99, 102, 241, 0.3)'],
						[1, 'rgba(99, 102, 241, 0)'],
					],
				},
			},
			...(benchmarkName && data.some(item => item.InRef !== undefined)
				? [
						{
							name: benchmarkName,
							data: data.map(item => item.InRef),
							color: '#a855f7',
							fillColor: {
								linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
								stops: [
									[0, 'rgba(168, 85, 247, 0.2)'],
									[1, 'rgba(168, 85, 247, 0)'],
								],
							},
						},
					]
				: []),
		],
	};

	return (
		<div className={cn('bg-white rounded-2xl border border-gray-200 shadow-sm', className)}>
			<div className="p-4 border-b border-gray-100">
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-3">
						<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
							<svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
							</svg>
						</div>
						<div>
							<h3 className="text-sm font-semibold text-gray-900">Évolution Base 100</h3>
							<p className="text-xs text-gray-500">Performance cumulée</p>
						</div>
					</div>
					<div className="flex gap-1 p-1 bg-gray-100 rounded-xl">
						{periods.map(period => (
							<button
								key={period.value}
								onClick={() => onPeriodChange(period.value)}
								className={cn(
									'px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200',
									selectedPeriod === period.value
										? 'bg-indigo-600 text-white shadow-sm'
										: 'text-gray-600 hover:bg-gray-200',
								)}
							>
								{period.label}
							</button>
						))}
					</div>
				</div>
			</div>
			<div className="p-4">
				<HighchartsReact highcharts={Highcharts} options={chartOptions} />
			</div>
		</div>
	);
}
