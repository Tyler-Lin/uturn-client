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

function LocationIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path
        fillRule="evenodd"
        d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path
        fillRule="evenodd"
        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm0 8.625a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM15.375 12a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function NoteIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path
        fillRule="evenodd"
        d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625zM7.5 15a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5A.75.75 0 017.5 15zm.75 2.25a.75.75 0 000 1.5H12a.75.75 0 000-1.5H8.25z"
        clipRule="evenodd"
      />
      <path d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z" />
    </svg>
  );
}

function CarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path d="M3.375 4.5C2.339 4.5 1.5 5.34 1.5 6.375V13.5h12V6.375c0-1.036-.84-1.875-1.875-1.875h-8.25zM13.5 15h-12v2.625c0 1.035.84 1.875 1.875 1.875h.375a3 3 0 116 0h3a.75.75 0 00.75-.75V15z" />
      <path d="M8.25 19.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0zM15.75 6.75a.75.75 0 00-.75.75v11.25c0 .087.015.17.042.248a3 3 0 015.958.464c.853-.175 1.5-.935 1.5-1.838V13.5a.75.75 0 00-.75-.75H18v-5.25a.75.75 0 00-.75-.75h-1.5z" />
      <path d="M19.5 19.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" />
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
      <div className="space-y-4">
        <Input
          label="起點"
          placeholder="請輸入上車地點"
          value={pickup}
          onChange={setPickup}
          icon={<LocationIcon />}
        />

        <Input
          label="終點"
          placeholder="請輸入目的地"
          value={dropoff}
          onChange={setDropoff}
          icon={<TargetIcon />}
        />

        <Input
          label="備註 (選填)"
          placeholder="有任何特殊需求嗎？"
          value={note}
          onChange={setNote}
          icon={<NoteIcon />}
        />

        <div className="pt-2">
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
