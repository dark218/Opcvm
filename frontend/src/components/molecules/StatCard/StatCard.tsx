'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'gradient' | 'outline';
  className?: string;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  variant = 'default',
  className,
}: StatCardProps) {
  return (
    <Card className={cn(
      'p-6 transition-all duration-300 hover:shadow-lg',
      variant === 'default' && 'bg-white border-gray-200',
      variant === 'gradient' && 'bg-gradient-to-br from-indigo-500 to-purple-600 border-0 text-white',
      variant === 'outline' && 'bg-transparent border-2 border-dashed border-gray-300',
      className
    )}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className={cn(
            'text-sm font-medium mb-1',
            variant === 'gradient' ? 'text-indigo-100' : 'text-gray-500'
          )}>
            {title}
          </p>
          <p className={cn(
            'text-3xl font-bold tracking-tight',
            variant === 'gradient' ? 'text-white' : 'text-gray-900'
          )}>
            {value}
          </p>
          {subtitle && (
            <p className={cn(
              'text-sm mt-1',
              variant === 'gradient' ? 'text-indigo-200' : 'text-gray-400'
            )}>
              {subtitle}
            </p>
          )}
          {trend && (
            <div className={cn(
              'flex items-center gap-1 mt-2 text-sm font-medium',
              trend.isPositive ? 'text-emerald-500' : 'text-red-500'
            )}>
              {trend.isPositive ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              )}
              <span>{trend.isPositive ? '+' : ''}{trend.value}%</span>
            </div>
          )}
        </div>
        {icon && (
          <div className={cn(
            'w-12 h-12 rounded-xl flex items-center justify-center',
            variant === 'gradient'
              ? 'bg-white/20'
              : 'bg-gradient-to-br from-indigo-100 to-purple-100'
          )}>
            <div className={cn(
              variant === 'gradient' ? 'text-white' : 'text-indigo-600'
            )}>
              {icon}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
