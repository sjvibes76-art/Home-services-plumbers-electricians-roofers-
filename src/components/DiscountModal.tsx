import { useEffect, useState, FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, Tag, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';
import { validateDiscountEmail } from '../utils/validation';

interface DiscountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DiscountModal({ isOpen, onClose }: DiscountModalProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Lock body scroll and listen for Escape key while open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateDiscountEmail(email);
    if (!check.valid) {
      setError(check.error || 'Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="discount-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#FAFAF7] text-[#262B33] rounded-[10px] shadow-2xl border border-gray-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1F2937] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F5E9D3] mb-1">
              New Austin Homeowner Offer
            </p>
            <h2
              id="discount-modal-title"
              className="font-display text-3xl font-bold uppercase tracking-tight leading-none text-white"
            >
              {BRAND_CONFIG.promoBanner.discountTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close discount offer modal"
            className="w-9 h-9 rounded-[8px] bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <p className="text-sm text-[#262B33] leading-relaxed">
                Enter your email to reveal your instant <strong>$50 off voucher</strong> good toward
                any plumbing, electrical, or roofing repair over $250.
              </p>

              <div>
                <label
                  htmlFor="discount-modal-email"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#1F2937] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="discount-modal-email"
                  type="email"
                  autoFocus
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-[10px] bg-white border border-gray-300 text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#D62828]"
                />
                {error && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#D62828]">
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Unlock My $50 Off Voucher
              </button>

              <div className="flex items-center justify-between text-xs text-[#6B7280] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#1F2937]" />
                  No spam. Instant code reveal.
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="underline hover:text-[#1F2937]"
                >
                  No thanks
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4 text-center py-2">
              <div className="w-12 h-12 rounded-full bg-[#DCEBF7] text-[#1F2937] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7 text-[#D62828]" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                  Your $50 Voucher Is Ready
                </h3>
                <p className="text-sm text-[#6B7280] mt-1">
                  Registered for <span className="font-medium text-[#1F2937]">{email.trim()}</span>.
                  Mention this code when booking or show it to your technician on arrival.
                </p>
              </div>

              <div className="p-4 rounded-[10px] bg-[#F5E9D3] border border-[#e3d2b3] flex items-center justify-center gap-2.5">
                <Tag className="w-5 h-5 text-[#D62828]" />
                <span className="font-display text-2xl font-extrabold tracking-wider text-[#1F2937] tabular-nums">
                  {BRAND_CONFIG.promoBanner.discountCode}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <Link
                  to="/request-service?promo=SAVE50"
                  onClick={onClose}
                  className="flex-1 py-2.5 px-4 rounded-[10px] bg-[#D62828] hover:bg-[#B91F1F] text-white font-semibold text-sm text-center transition-colors"
                >
                  Book Online With SAVE50
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="py-2.5 px-4 rounded-[10px] bg-[#EEF1F4] hover:bg-gray-200 text-[#1F2937] font-semibold text-sm transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
