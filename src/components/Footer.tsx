import { AuraLogoMark } from '@/src/components/Nav';
import type { RoutePath } from '@/src/lib/utils';

interface FooterProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
  onOpenCheckout: () => void;
}

export function Footer({ onNavigate, onOpenCheckout }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#0E1014] px-6 pt-20 pb-12 text-[#D9DCE2]">
      <div className="mx-auto max-w-[1260px]">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-12">
          {/* Brand + tagline */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="flex cursor-pointer items-center gap-2.5 text-[#FBF5F1]"
            >
              <AuraLogoMark className="h-6 w-6" />
              <span className="font-display text-2xl tracking-[0.16em]">
                HUSSAYNE
              </span>
            </button>
            <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-[#A8B5C7]">
              Precision biometric sensing distilled into aerospace titanium.
              Quietly engineered for sleep, recovery, and lasting clarity.
            </p>
          </div>

          {/* 3 Link Columns: Shop, Company, Support */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7C8FA8]">
                Shop
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={onOpenCheckout}
                    className="cursor-pointer text-[#D9DCE2] transition-colors hover:text-[#FFEFD5]"
                  >
                    Hussayne Ring 2
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/', '#buy')}
                    className="cursor-pointer text-[#D9DCE2] transition-colors hover:text-[#FFEFD5]"
                  >
                    Finishes
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/subscription')}
                    className="cursor-pointer text-[#D9DCE2] transition-colors hover:text-[#FFEFD5]"
                  >
                    Membership
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/', '#unboxing')}
                    className="cursor-pointer text-[#D9DCE2] transition-colors hover:text-[#FFEFD5]"
                  >
                    Sizing Kit
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7C8FA8]">
                Company
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="cursor-pointer text-[#D9DCE2] transition-colors hover:text-[#FFEFD5]"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/technology')}
                    className="cursor-pointer text-[#D9DCE2] transition-colors hover:text-[#FFEFD5]"
                  >
                    Technology
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/', '#testimonials')}
                    className="cursor-pointer text-[#D9DCE2] transition-colors hover:text-[#FFEFD5]"
                  >
                    Worn By
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/about', '#timeline')}
                    className="cursor-pointer text-[#D9DCE2] transition-colors hover:text-[#FFEFD5]"
                  >
                    Timeline
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7C8FA8]">
                Support
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/subscription', '#faq')}
                    className="cursor-pointer text-[#D9DCE2] transition-colors hover:text-[#FFEFD5]"
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCheckout}
                    className="cursor-pointer text-[#D9DCE2] transition-colors hover:text-[#FFEFD5]"
                  >
                    2-Year Warranty
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCheckout}
                    className="cursor-pointer text-[#D9DCE2] transition-colors hover:text-[#FFEFD5]"
                  >
                    Returns &amp; Exchanges
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/technology', '#certs')}
                    className="cursor-pointer text-[#D9DCE2] transition-colors hover:text-[#FFEFD5]"
                  >
                    Privacy &amp; Safety
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#7C8FA8] sm:flex-row sm:items-center">
          <div>&copy; 2026 Hussayne Wellness Labs. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="transition-colors hover:text-[#FBF5F1]"
            >
              Instagram
            </a>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="transition-colors hover:text-[#FBF5F1]"
            >
              Journal
            </a>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="transition-colors hover:text-[#FBF5F1]"
            >
              X / Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
