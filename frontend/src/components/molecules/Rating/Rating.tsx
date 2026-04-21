'use client';

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { faStar as faStarOutline } from '@fortawesome/free-regular-svg-icons';
import { cn } from '@/lib/utils';

interface RatingProps {
	value: number;
	max?: number;
	onChange?: (value: number) => void;
	size?: 'sm' | 'md' | 'lg';
	readonly?: boolean;
	showValue?: boolean;
	className?: string;
}

export function Rating({
	value,
	max = 5,
	onChange,
	size = 'md',
	readonly = false,
	showValue = false,
	className,
}: RatingProps) {
	const sizeClasses = {
		sm: 'text-sm',
		md: 'text-lg',
		lg: 'text-2xl',
	};

	const handleClick = (index: number) => {
		if (!readonly && onChange) {
			onChange(index);
		}
	};

	return (
		<div className={cn('flex items-center gap-1', className)}>
			<div
				className={cn(
					'flex items-center gap-0.5 p-1.5 rounded-lg',
					!readonly && 'bg-gray-50 border border-gray-100',
				)}
			>
				{Array.from({ length: max }, (_, i) => i + 1).map(index => {
					const isFilled = index <= value;

					return (
						<button
							key={index}
							type="button"
							onClick={() => handleClick(index)}
							disabled={readonly}
							className={cn(
								'p-0.5 transition-all duration-200',
								!readonly && 'hover:scale-110 cursor-pointer',
								readonly && 'cursor-default',
							)}
						>
							<FontAwesomeIcon
								icon={isFilled ? faStar : faStarOutline}
								className={cn(
									sizeClasses[size],
									'transition-colors duration-200',
									isFilled
										? 'text-yellow-400 drop-shadow-[0_0_4px_rgba(250,204,21,0.4)]'
										: 'text-gray-300',
								)}
							/>
						</button>
					);
				})}
			</div>

			{showValue && (
				<span className="text-sm font-medium text-gray-600 ml-2">
					{value}/{max}
				</span>
			)}
		</div>
	);
}
