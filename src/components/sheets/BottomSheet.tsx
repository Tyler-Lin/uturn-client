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
  // 展開時的動畫
  const sheetSpring = useSpring({
    transform: isOpen ? 'translateY(0%)' : 'translateY(100%)',
    opacity: isOpen ? 1 : 0,
    config: { tension: 280, friction: 28 },
  });

  // FAB 按鈕的動畫（Sheet 關閉時顯示）
  const fabSpring = useSpring({
    transform: isOpen ? 'translateY(100px)' : 'translateY(0px)',
    opacity: isOpen ? 0 : 1,
    config: { tension: 280, friction: 28 },
  });

  return (
    <>
      {/* 浮動按鈕 - 收合時顯示 */}
      <animated.button
        style={fabSpring}
        onClick={onToggle}
        className={twMerge(
          'fixed right-4 bottom-6 z-40',
          'flex items-center gap-2 rounded-full px-5 py-3',
          'border border-white/50 bg-white/80 shadow-lg backdrop-blur-xl',
          'transition-shadow hover:shadow-xl',
          'active:scale-95'
        )}
        aria-label="開啟叫車面板"
      >
        <span
          className="flex h-10 w-10 items-center justify-center rounded-full text-white"
          style={{ background: 'linear-gradient(135deg, #7FFFD4 0%, #87CEEB 100%)' }}
        >
          <ChevronUpIcon className="h-6 w-6" />
        </span>
        <span className="pr-1 font-medium text-gray-700">{title}</span>
      </animated.button>

      {/* Bottom Sheet - 展開時顯示 */}
      <animated.div
        style={sheetSpring}
        className={twMerge(
          'fixed right-0 bottom-0 left-0 z-50',
          'rounded-t-3xl border-t border-white/50 bg-white/70 backdrop-blur-xl',
          'flex max-h-[85vh] flex-col',
          className
        )}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
      >
        {/* Header - 可點擊收合 */}
        <button
          onClick={onToggle}
          className="flex w-full flex-col items-center pt-3 pb-2 active:bg-gray-100/50"
          aria-label="收合面板"
        >
          {/* Pill Indicator */}
          <div className="h-1.5 w-12 rounded-full bg-gray-300" />
          <div className="mt-2 flex items-center gap-1 text-sm text-gray-500">
            <ChevronDownIcon className="h-4 w-4" />
            <span>點擊收合</span>
          </div>
        </button>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 pb-8">{children}</div>
      </animated.div>
    </>
  );
}
