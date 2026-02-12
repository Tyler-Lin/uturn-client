import { useRef, useEffect, type ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';
import type { Location } from '../../types/ride';
import { usePlacesAutocomplete } from '../../hooks';

interface PlaceAutocompleteProps {
  label?: string;
  placeholder?: string;
  icon?: ReactNode;
  className?: string;
  onPlaceSelect: (location: Location) => void;
}

export function PlaceAutocomplete({
  label,
  placeholder,
  icon,
  className,
  onPlaceSelect,
}: PlaceAutocompleteProps) {
  const { inputValue, setInputValue, setDisplayValue, predictions, selectPlace, clearPredictions } =
    usePlacesAutocomplete();

  const containerRef = useRef<HTMLDivElement>(null);
  const isOpen = predictions.length > 0;

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        clearPredictions();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [clearPredictions]);

  const handleSelect = async (placeId: string) => {
    const location = await selectPlace(placeId);
    if (location) {
      setDisplayValue(location.address);
      onPlaceSelect(location);
    }
  };

  return (
    <div ref={containerRef} className={twMerge('relative w-full', className)}>
      {label && (
        <label className="text-text-muted mb-1.5 block text-xs font-medium tracking-wider uppercase">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="text-aquamarine/70 absolute top-1/2 left-3.5 -translate-y-1/2">
            {icon}
          </span>
        )}
        <input
          type="text"
          value={inputValue}
          onChange={e => {
            setInputValue(e.target.value);
          }}
          placeholder={placeholder}
          className={twMerge(
            'dark-glass-surface text-text-primary placeholder:text-text-muted/60 w-full rounded-xl px-4 py-3 text-[15px] transition-all duration-200',
            'focus:border-aquamarine/30 focus:ring-aquamarine/20 focus:ring-1 focus:outline-none',
            icon && 'pl-11'
          )}
        />
      </div>

      {isOpen && (
        <ul className="dark-glass absolute z-50 mt-1.5 max-h-60 w-full overflow-y-auto rounded-xl py-1">
          {predictions.map(p => (
            <li key={p.placeId}>
              <button
                type="button"
                className="w-full px-4 py-2.5 text-left transition-colors hover:bg-white/5"
                onClick={() => handleSelect(p.placeId)}
              >
                <span className="text-text-primary block text-sm font-medium">{p.mainText}</span>
                <span className="text-text-muted block text-xs">{p.secondaryText}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
