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
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          readOnly={readOnly}
          className={twMerge(
            'dark-glass-surface text-text-primary placeholder:text-text-muted/60 w-full rounded-xl px-4 py-3 text-[15px] transition-all duration-200',
            'focus:border-aquamarine/30 focus:ring-aquamarine/20 focus:ring-1 focus:outline-none',
            'read-only:cursor-default read-only:opacity-70',
            icon && 'pl-11'
          )}
        />
      </div>
    </div>
  );
}
