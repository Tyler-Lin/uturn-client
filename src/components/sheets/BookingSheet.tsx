import { useState } from 'react';
import type { BookingData } from '../../types/ride';
import { Button, Input } from '../ui';
import { BottomSheet } from './BottomSheet';

interface BookingSheetProps {
  onSubmit: (booking: BookingData) => void;
  isLoading: boolean;
  isOpen: boolean;
  onToggle: () => void;
}

function PickupIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="12" r="8" strokeDasharray="4 3" />
    </svg>
  );
}

function DropoffIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function NoteIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

function CarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
    </svg>
  );
}

export function BookingSheet({ onSubmit, isLoading, isOpen, onToggle }: BookingSheetProps) {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = () => {
    if (!pickup.trim() || !dropoff.trim()) return;
    onSubmit({
      pickup: pickup.trim(),
      dropoff: dropoff.trim(),
      note: note.trim() || undefined,
    });
  };

  const isValid = pickup.trim() && dropoff.trim();

  return (
    <BottomSheet isOpen={isOpen} onToggle={onToggle} title="叫車服務">
      <div className="space-y-5">
        {/* Branding header */}
        <div className="animate-fade-up text-center">
          <h2 className="font-display text-text-primary text-xl font-bold tracking-tight">
            去哪裡？
          </h2>
          <p className="text-text-muted mt-0.5 text-sm">輸入起訖點，為您派遣自駕車</p>
        </div>

        {/* Route inputs with connector line */}
        <div className="animate-fade-up stagger-1 relative">
          {/* Vertical connector line */}
          <div className="absolute top-[52px] bottom-[52px] left-[22px] w-[2px]">
            <div
              className="h-full w-full rounded-full"
              style={{
                background: 'linear-gradient(180deg, #7FFFD4 0%, #87CEEB 100%)',
                opacity: 0.25,
              }}
            />
          </div>

          <div className="space-y-3">
            <Input
              label="起點"
              placeholder="請輸入上車地點"
              value={pickup}
              onChange={setPickup}
              icon={<PickupIcon />}
            />

            <Input
              label="終點"
              placeholder="請輸入目的地"
              value={dropoff}
              onChange={setDropoff}
              icon={<DropoffIcon />}
            />
          </div>
        </div>

        <div className="animate-fade-up stagger-2">
          <Input
            label="備註 (選填)"
            placeholder="有任何特殊需求嗎？"
            value={note}
            onChange={setNote}
            icon={<NoteIcon />}
          />
        </div>

        <div className="animate-fade-up stagger-3 pt-1">
          <Button fullWidth isLoading={isLoading} disabled={!isValid} onClick={handleSubmit}>
            <span className="flex items-center justify-center gap-2">
              <CarIcon />
              <span>呼叫自駕車</span>
            </span>
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
