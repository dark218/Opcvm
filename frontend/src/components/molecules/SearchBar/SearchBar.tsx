'use client';

import React from 'react';
import Link from 'next/link';
import Select from 'react-select';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SearchOption {
  value: string | number;
  label: string;
}

interface SearchBarProps {
  options: SearchOption[];
  value: SearchOption | null;
  onChange: (option: SearchOption | null) => void;
  onSearch?: () => void;
  placeholder?: string;
  linkHref?: string;
  variant?: 'light' | 'dark' | 'glass';
  className?: string;
}

export function SearchBar({
  options,
  value,
  onChange,
  onSearch,
  placeholder = 'Rechercher...',
  linkHref,
  variant = 'light',
  className,
}: SearchBarProps) {
  const isDark = variant === 'dark' || variant === 'glass';

  const selectStyles = {
    control: (base: object) => ({
      ...base,
      backgroundColor: isDark ? 'transparent' : 'white',
      border: 'none',
      boxShadow: 'none',
      minWidth: '250px',
      cursor: 'pointer',
    }),
    singleValue: (base: object) => ({
      ...base,
      color: isDark ? 'white' : '#1f2937',
    }),
    input: (base: object) => ({
      ...base,
      color: isDark ? 'white' : '#1f2937',
    }),
    placeholder: (base: object) => ({
      ...base,
      color: isDark ? 'rgba(148, 163, 184, 0.7)' : '#9ca3af',
    }),
    menu: (base: object) => ({
      ...base,
      backgroundColor: isDark ? '#1e293b' : 'white',
      border: isDark ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid #e5e7eb',
      borderRadius: '12px',
      overflow: 'hidden',
      zIndex: 50,
    }),
    option: (base: object, state: { isFocused: boolean }) => ({
      ...base,
      backgroundColor: state.isFocused
        ? isDark ? 'rgba(99, 102, 241, 0.2)' : '#f3f4f6'
        : 'transparent',
      color: isDark ? 'white' : '#1f2937',
      cursor: 'pointer',
      '&:hover': {
        backgroundColor: isDark ? 'rgba(99, 102, 241, 0.3)' : '#e5e7eb',
      },
    }),
  };

  const containerClasses = cn(
    'flex items-center gap-2 p-2 rounded-2xl transition-all duration-300',
    variant === 'light' && 'bg-white border border-gray-200 shadow-sm hover:border-indigo-300',
    variant === 'dark' && 'bg-slate-800 border border-slate-700 hover:border-indigo-500',
    variant === 'glass' && 'bg-white/5 backdrop-blur-sm border border-white/10 hover:border-indigo-500/50',
    className
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.();
  };

  const SearchButton = () => (
    <Button
      type="submit"
      className={cn(
        'px-5 py-2.5 rounded-xl font-medium transition-all duration-300',
        'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500',
        'text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40'
      )}
    >
      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      Rechercher
    </Button>
  );

  return (
    <form onSubmit={handleSubmit} className={containerClasses}>
      <div className="flex items-center gap-2 px-3">
        <svg className={cn('w-5 h-5', isDark ? 'text-slate-400' : 'text-gray-400')} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      <Select
        options={options}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        styles={selectStyles}
        isSearchable
        isClearable
        className="flex-1"
      />

      {linkHref && value ? (
        <Link href={`${linkHref}/${value.value}`} className="no-underline">
          <SearchButton />
        </Link>
      ) : (
        <SearchButton />
      )}
    </form>
  );
}
