import React, { useState, useEffect } from 'react';
import { Shield } from 'lucide-react';

interface CookieConsentProps {
  forceOpen?: boolean;
  isFrench?: boolean;
  onVisibilityChange?: (visible: boolean) => void;
  onCloseSettings?: () => void;
}

export const CookieConsent: React.FC<CookieConsentProps> = ({
  forceOpen = false,
  isFrench = false,
  onVisibilityChange,
  onCloseSettings,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('onix_cookie_consent');
    const shouldShow = !saved || forceOpen;
    setIsVisible(shouldShow);
    onVisibilityChange?.(shouldShow);
  }, [forceOpen, onVisibilityChange]);

  const handleChoice = (accepted: boolean) => {
    localStorage.setItem('onix_cookie_consent', accepted ? 'accepted' : 'rejected');
    setIsVisible(false);
    onVisibilityChange?.(false);
    onCloseSettings?.();
  };

  if (!isVisible && !forceOpen) return null;

  return (
    <aside
      role="region"
      aria-label={isFrench ? 'Préférences de cookies' : 'Cookie preferences'}
      className="fixed bottom-2.5 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-auto max-w-[330px] z-50 bg-white/95 backdrop-blur-md text-slate-900 rounded-2xl border border-slate-200/90 shadow-[0_8px_24px_rgba(15,23,42,0.12)] p-2.5 sm:p-3.5"
    >
      <div className="space-y-2">
        <div className="flex items-start gap-2">
          <Shield className="w-3.5 h-3.5 text-[#B12D24] shrink-0 mt-0.5" />
          <p className="text-[11px] sm:text-xs text-slate-600 leading-snug">
            <span className="font-semibold text-slate-900">
              {isFrench ? 'Cookies : ' : 'Cookies: '}
            </span>
            {isFrench
              ? "Essentiels et mesure d'audience optionnelle (Loi n° 2008-12 / Act 843)."
              : 'Essential cookies plus optional analytics (Act 843 & Law No. 2008-12).'}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleChoice(false)}
            className="flex-1 min-h-[34px] px-2.5 py-1 border border-slate-300 hover:border-slate-400 bg-slate-50 hover:bg-slate-100 rounded-lg text-[11px] sm:text-xs font-semibold text-slate-800 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            {isFrench ? 'Refuser' : 'Reject optional'}
          </button>
          <button
            type="button"
            onClick={() => handleChoice(true)}
            className="flex-1 min-h-[34px] px-2.5 py-1 bg-[#B12D24] hover:bg-black text-white rounded-lg text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24]"
          >
            {isFrench ? 'Tout accepter' : 'Accept all'}
          </button>
        </div>
      </div>
    </aside>
  );
};
