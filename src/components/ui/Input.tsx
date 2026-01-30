import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  icon?: ReactNode;
  readOnly?: boolean;
  className?: string;
}

export function Input({
  label,
  placeholder,
  value,
  onChange,
  icon,
  readOnly = false,
  className,
}: InputProps) {
  return (
    <div className={twMerge('w-full', className)}>
      {label && <label className="mb-1.5 block text-sm font-medium text-gray-700">{label}</label>}
      <div className="relative">
        {icon && (
          <span className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-500">{icon}</span>
        )}
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          readOnly={readOnly}
          className={twMerge(
            'w-full rounded-xl border border-white/50 bg-white/70 px-4 py-3 text-gray-900 shadow-sm backdrop-blur-xl transition-all duration-200 placeholder:text-gray-400',
            'focus:border-transparent focus:ring-2 focus:ring-[#7FFFD4] focus:outline-none',
            'read-only:cursor-default read-only:bg-white/50',
            icon && 'pl-10'
          )}
        />
      </div>
    </div>
  );
}
