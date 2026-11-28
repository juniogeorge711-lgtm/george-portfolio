import { ArrowUp, MessageCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function FloatingActions({ showBackToTop }: { showBackToTop: boolean }) {
  const whatsappUrl = `https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=${encodeURIComponent(
    PERSONAL_INFO.whatsappPrefill
  )}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating WhatsApp Button (bottom-left) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message George Junior on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 left-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 hover:bg-emerald-500 hover:-translate-y-0.5 transition-all duration-150"
      >
        <MessageCircle className="h-5 w-5" />
      </a>

      {/* Back to Top Button (bottom-right, appears after scroll) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        title="Back to top"
        className={`fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-[#0B1020]/95 text-slate-800 dark:text-slate-100 shadow-lg backdrop-blur-sm hover:border-blue-500 hover:-translate-y-0.5 transition-all duration-200 ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </>
  );
}
