import { useEffect } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative flex flex-col w-full max-w-5xl h-[88vh] rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6 bg-white shrink-0">
          <div className="min-w-0">
            <h2
              id="resume-modal-title"
              className="text-lg font-semibold tracking-tight text-slate-900 truncate"
            >
              {PROFILE.name} — Curriculum Vitae
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 truncate">PDF Document · 2 Pages</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open in tab
            </a>
            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvDownloadName}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100 relative">
          <object
            data={`${PROFILE.cvUrl}#toolbar=0&navpanes=0`}
            type="application/pdf"
            className="w-full h-full"
            aria-label="Suwan Sameer Tiwari Resume PDF"
          >
            <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
              <p className="text-sm text-slate-600 max-w-md">
                Inline PDF preview is unavailable in this browser. You can open or download the
                curriculum vitae directly.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open PDF
                </a>
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvDownloadName}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] transition-colors"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
}
