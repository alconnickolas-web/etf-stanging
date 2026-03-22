import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { Bank } from "@/data/banks";

import {Icon } from "@iconify/react"

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  banks: Bank[];
  onBankSelect: (bank: Bank) => void;
  placeholder?: string;
}

const SearchBar = ({ 
  value, 
  onChange, 
  banks = [], 
  onBankSelect,
  placeholder = "Search" 
}: SearchBarProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Show first 10 banks in dropdown when focused and no search
  const dropdownBanks = banks?.slice(0, 10) || [];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleBankClick = (bank: Bank) => {
    onBankSelect(bank);
    setIsFocused(false);
  };

  return (
    <div 
      ref={containerRef} 
      className={`relative ml-auto transition-all duration-300 ease-out ${
        isFocused ? 'w-full md:w-[100%]' : 'w-full md:w-[40%]'
      }`}
    >
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        placeholder={placeholder}
        className="search-input pl-4 pr-12"
        aria-label="Search financial institutions"
      />
      {value ? (
        <button
          onClick={() => onChange("")}
          className="absolute right-10 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}

      {/* searchbar icon search */}
      <button className="absolute right-4 top-1/2 h-8 w-8 -translate-y-1/2 bg-[#ffb829] rounded-full" >
      <Icon icon="subway:search" width="512" height="512" className="text-white w-6 h-6" />
      </button>
      
      {/* Dropdown for banks when focused and no search query */}
      {isFocused && !value && (
        <div className="absolute top-full left-0 right-0 z-50 mt-2 max-h-80 overflow-y-auto rounded-lg border border-border bg-card shadow-lg animate-fade-in">
          <div className="p-2">
            <p className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Popular Institutions
            </p>
            {dropdownBanks.map((bank) => (
              <button
                key={bank.id}
                onClick={() => handleBankClick(bank)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left transition-colors hover:bg-muted"
              >
                <img
                  src={bank.logo}
                  alt={`${bank.name} logo`}
                  className="h-6 w-6 object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="text-sm font-medium text-foreground">{bank.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
