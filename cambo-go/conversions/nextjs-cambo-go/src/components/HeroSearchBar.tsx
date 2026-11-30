'use client';

import React, {useState} from 'react';
import {useRouter} from 'next/navigation';
import {Search} from 'lucide-react';

export const HeroSearchBar: React.FC = () => {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(
      trimmed ? `/destinations?q=${encodeURIComponent(trimmed)}` : '/destinations',
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-5 bg-white border border-[#E3DDD0] rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
      role="search"
      aria-label="Quick destination search"
    >
      <div className="relative flex-1 flex items-center">
        <Search
          className="w-4 h-4 text-[#5E5A50] absolute left-3.5 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by temple, island, province, or activity (e.g., Kampot, Waterfall, Koh Rong)..."
          aria-label="Search destinations by name or keyword"
          className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F9F7F2] border border-[#E3DDD0] rounded-md text-[#1C1B18] placeholder:text-[#787366] focus:border-[#14533C] focus:outline-none"
        />
      </div>
      <button
        type="submit"
        className="px-5 py-2.5 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        Search Destinations
      </button>
    </form>
  );
};
