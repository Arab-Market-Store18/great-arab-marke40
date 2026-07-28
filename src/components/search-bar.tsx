'use client';

import SearchBarNew from '@/components/search/SearchBar';
import { type Category } from '@/lib/types';

interface SearchBarProps {
  allCategories?: Category[];
  className?: string;
}

export function SearchBar({ allCategories: _unused, className }: SearchBarProps) {
  return (
    <SearchBarNew
      className={className}
      placeholder="ابحث عن منتج، ماركة، فئة..."
    />
  );
}
