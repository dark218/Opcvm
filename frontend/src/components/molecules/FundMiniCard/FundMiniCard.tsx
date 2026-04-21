'use client';

import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Rating } from '../Rating';
import { cn } from '@/lib/utils';

interface FundMiniCardProps {
  id: number;
  name: string;
  isin?: string;
  category?: string;
  country?: string;
  performance?: number;
  value?: number;
  currency?: string;
  rating?: number;
  className?: string;
}

export function FundMiniCard({
  id,
  name,
  isin,
  category,
  country,
  performance,
  value,
  currency = 'EUR',
  rating = 0,
  className,
}: FundMiniCardProps) {
  const isPositive = performance !== undefined && performance >= 0;

  return (
    <Link href={`/Opcvm/${id}`} className="no-underline block">
      <Card className={cn(
        'p-4 transition-all duration-300',
        'hover:shadow-lg hover:border-indigo-200 hover:-translate-y-1',
        'cursor-pointer group',
        className
      )}>
        <div className="flex items-start justify-between gap-4">
          {/* Left: Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors truncate">
              {name}
            </h3>

            <div className="flex items-center gap-2 mt-1">
              {isin && (
                <span className="text-xs font-mono text-gray-400">{isin}</span>
              )}
              {category && (
                <Badge variant="secondary" className="text-xs">
                  {category}
                </Badge>
              )}
            </div>

            {country && (
              <p className="text-sm text-gray-500 mt-1">{country}</p>
            )}

            {rating > 0 && (
              <div className="mt-2">
                <Rating value={rating} size="sm" readonly />
              </div>
            )}
          </div>

          {/* Right: Performance & Value */}
          <div className="text-right flex-shrink-0">
            {performance !== undefined && (
              <div className={cn(
                'text-lg font-bold',
                isPositive ? 'text-emerald-500' : 'text-red-500'
              )}>
                {isPositive ? '+' : ''}{performance.toFixed(2)}%
              </div>
            )}

            {value !== undefined && (
              <div className="text-sm text-gray-600 mt-1">
                {value.toFixed(2)} {currency}
              </div>
            )}

            {/* Arrow indicator */}
            <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <svg className="w-5 h-5 text-indigo-500 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
