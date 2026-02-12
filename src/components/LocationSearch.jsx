import React, { useState, useEffect, useRef } from 'react';
import { Input } from "@/components/ui/input";
import { base44 } from '@/api/base44Client';
import { MapPin, Loader2 } from 'lucide-react';

export default function LocationSearch({ value, onChange }) {
  const [query, setQuery] = useState(value || '');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selected, setSelected] = useState(!!value);
  const debounceRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchLocations = async (searchQuery) => {
    if (searchQuery.length < 3) {
      setResults([]);
      return;
    }
    setLoading(true);
    const res = await base44.integrations.Core.InvokeLLM({
      prompt: `Given the search query "${searchQuery}", return a list of up to 5 real matching cities/locations in the format "City, State/Province, Country". Only return real, valid locations. Be concise.`,
      response_json_schema: {
        type: "object",
        properties: {
          locations: {
            type: "array",
            items: { type: "string" }
          }
        }
      }
    });
    setResults(res.locations || []);
    setLoading(false);
    setShowDropdown(true);
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    setSelected(false);
    onChange('');

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      searchLocations(val);
    }, 500);
  };

  const handleSelect = (location) => {
    setQuery(location);
    setSelected(true);
    onChange(location);
    setShowDropdown(false);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search for your city..."
          value={query}
          onChange={handleInputChange}
          onFocus={() => results.length > 0 && !selected && setShowDropdown(true)}
          className="pl-10"
        />
        {loading && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-gray-400" />}
      </div>
      {showDropdown && results.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {results.map((loc, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSelect(loc)}
              className="w-full text-left px-4 py-2.5 hover:bg-[#2D1B4E]/5 text-sm flex items-center gap-2 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C9A227] flex-shrink-0" />
              {loc}
            </button>
          ))}
        </div>
      )}
      {!selected && query.length > 0 && (
        <p className="text-xs text-amber-600 mt-1">Please select a location from the dropdown</p>
      )}
    </div>
  );
}