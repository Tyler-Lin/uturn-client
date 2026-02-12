import type { ReactNode } from 'react';
import { animated, useSpring } from '@react-spring/web';
import { twMerge } from 'tailwind-merge';

interface BottomSheetProps {
  children: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  title?: string;
  className?: string;
}

function ChevronUpIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M11.47 7.72a.75.75 0 011.06 0l7.5 7.5a.75.75 0 11-1.06 1.06L12 9.31l-6.97 6.97a.75.75 0 01-1.06-1.06l7.5-7.5z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function BottomSheet({
  children,
  isOpen,
  onToggle,
  title = '叫車服務',
  className,
}: BottomSheetProps) {
  const sheetSpring = useSpring({
    transform: isOpen ? 'translateY(0%)' : 'translateY(100%)',
    opacity: isOpen ? 1 : 0,
    config: { tension: 260, friction: 30 },
  });

  const fabSpring = useSpring({
    transform: isOpen ? 'translateY(100px)' : 'translateY(0px)',
    opacity: isOpen ? 0 : 1,
    config: { tension: 260, friction: 30 },
  });

  return (
    <>
      {/* FAB - visible when sheet collapsed */}
      <animated.button
        style={fabSpring}
        onClick={onToggle}
        className={twMerge(
          'fixed right-4 bottom-6 z-40',
          'dark-glass flex items-center gap-2.5 rounded-full px-5 py-3',
          'transition-shadow hover:shadow-xl',
          'active:scale-95'
        )}
        aria-label="開啟叫車面板"
      >
        <span
          className="flex h-9 w-9 items-center justify-center rounded-full"
          style={{
            background: 'linear-gradient(135deg, #7FFFD4 0%, #87CEEB 100%)',
            boxShadow: '0 0 16px rgba(127, 255, 212, 0.3)',
          }}
        >
          <ChevronUpIcon className="text-deep h-5 w-5" />
        </span>
        <span className="font-display text-text-primary pr-1 text-sm font-semibold">{title}</span>
      </animated.button>

      {/* Bottom Sheet */}
      <animated.div
        style={sheetSpring}
        className={twMerge(
          'fixed right-0 bottom-0 left-0 z-50',
          'dark-glass flex max-h-[85vh] flex-col rounded-t-[1.75rem]',
          className
        )}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
      >
        {/* Shimmer gradient border at top */}
        <div
          className="animate-shimmer-line absolute top-0 right-0 left-0 h-[2px] rounded-t-full"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, #7FFFD4 30%, #87CEEB 70%, transparent 100%)',
            backgroundSize: '200% 100%',
          }}
        />

        {/* Ambient glow behind top edge */}
        <div
          className="animate-glow-breathe pointer-events-none absolute -top-1 right-8 left-8 h-8 rounded-full blur-xl"
          style={{
            background: 'linear-gradient(90deg, rgba(127,255,212,0.15), rgba(135,206,235,0.15))',
          }}
        />

        {/* Header */}
        <button
          onClick={onToggle}
          className="flex w-full flex-col items-center pt-4 pb-2 active:opacity-70"
          aria-label="收合面板"
        >
          {/* Pill indicator */}
          <div
            className="h-1 w-10 rounded-full"
            style={{
              background: 'linear-gradient(90deg, #7FFFD4, #87CEEB)',
              opacity: 0.5,
            }}
          />
          <div className="text-text-muted mt-2 flex items-center gap-1 text-xs">
            <ChevronDownIcon className="h-3.5 w-3.5" />
            <span>收合</span>
          </div>
        </button>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 pb-8">{children}</div>
      </animated.div>
    </>
  );
}
