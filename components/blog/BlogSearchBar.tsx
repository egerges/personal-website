"use client";

import React, { useState, useEffect, useRef } from "react";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";

interface BlogSearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  suggestions: string[];
}

export const BlogSearchBar: React.FC<BlogSearchBarProps> = ({
  searchQuery,
  onSearchChange,
  suggestions
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredSuggestions = suggestions.filter(suggestion =>
    suggestion.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5);

  return (
    <div ref={searchRef} className="relative mx-auto my-8 max-w-xl">
      <MagnifyingGlassIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        onFocus={() => setShowSuggestions(true)}
        placeholder="Search posts and topics..."
        aria-label="Search blog posts"
        className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-12 pr-12 text-sm text-white placeholder-zinc-500 outline-none transition-all duration-300 focus:border-blue-primary/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-blue-primary/20"
      />
      {searchQuery && (
        <button
          onClick={() => {
            onSearchChange("");
            setShowSuggestions(false);
          }}
          className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-zinc-500 transition-colors duration-300 hover:bg-white/10 hover:text-white"
          aria-label="Clear search"
        >
          <XMarkIcon className="h-4 w-4" />
        </button>
      )}

      {showSuggestions && searchQuery && filteredSuggestions.length > 0 && (
        <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-white/10 bg-ink-900/95 shadow-2xl backdrop-blur-xl">
          {filteredSuggestions.map((suggestion, index) => (
            <button
              key={index}
              className="w-full border-b border-white/[0.05] px-5 py-3 text-left text-sm text-zinc-300 transition-colors duration-200 last:border-b-0 hover:bg-white/[0.05] hover:text-white"
              onClick={() => {
                onSearchChange(suggestion);
                setShowSuggestions(false);
              }}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
