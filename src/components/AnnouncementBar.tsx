import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface AnnouncementBarProps {
  onAction: () => void;
}

const MESSAGES = [
  { tag: 'JUST LAUNCHED', text: 'Hussayne Ring 2 is here. Pre-orders shipping in 14 days.' },
  { tag: 'LAUNCH OFFER', text: 'Save 15% on first 1,000 orders with code HUSSAYNE15.' },
  { tag: 'WORLDWIDE', text: 'Free shipping on every order, every country.' },
  { tag: 'LIMITED', text: 'First 500 buyers get a 30-day extended trial.' },
];

export function AnnouncementBar({ onAction }: AnnouncementBarProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % MESSAGES.length);
        setVisible(true);
      }, 260);
    }, 4200);
    return () => window.clearInterval(interval);
  }, []);

  const current = MESSAGES[index];

  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-8 items-center justify-center bg-[#0E1014] px-4 text-[#FBF5F1]">
      <button
        type="button"
        onClick={onAction}
        className="flex cursor-pointer items-center gap-2.5 text-[11px] tracking-[0.06em] transition-opacity duration-300 hover:opacity-80 focus-visible:outline-none focus-visible:underline"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <span className="font-semibold tracking-[0.18em] text-[#FFEFD5] whitespace-nowrap shrink-0">
          {current.tag}
        </span>
        <span aria-hidden="true" className="text-[#5E6B7E]">
          ·
        </span>
        <span className="truncate text-[#D9DCE2]">{current.text}</span>
        <ArrowRight className="h-3 w-3 shrink-0 text-[#FFEFD5]" aria-hidden="true" />
      </button>
    </div>
  );
}
