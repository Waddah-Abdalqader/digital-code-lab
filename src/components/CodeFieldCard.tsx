import { Copy, Check, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';

export type AccentTone = 'cyan' | 'violet' | 'emerald' | 'amber';

interface CodeFieldCardProps {
  id: string;
  label: string;
  hint: string;
  value: string;
  placeholder: string;
  isActiveSource?: boolean;
  error?: string | null;
  readOnly?: boolean;
  accent?: AccentTone;
  extraHeaderAction?: ReactNode;
  subFooter?: ReactNode;
  copyLabel: string;
  copiedLabel: string;
  activeSourceLabel: string;
  onChange?: (val: string) => void;
  onCopy: (label: string, val: string) => void;
  multiline?: boolean;
}

const ACCENT_CLASSES: Record<
  AccentTone,
  { ring: string; borderActive: string; labelText: string }
> = {
  cyan: {
    ring: 'focus:ring-cyan-400/50 focus:border-cyan-400/60',
    borderActive: 'border-cyan-400/55 shadow-[0_0_24px_-10px_rgba(56,189,248,0.45)]',
    labelText: 'text-cyan-300',
  },
  violet: {
    ring: 'focus:ring-violet-400/50 focus:border-violet-400/60',
    borderActive: 'border-violet-400/55 shadow-[0_0_24px_-10px_rgba(167,139,250,0.45)]',
    labelText: 'text-violet-300',
  },
  emerald: {
    ring: 'focus:ring-emerald-400/50 focus:border-emerald-400/60',
    borderActive: 'border-emerald-400/55 shadow-[0_0_24px_-10px_rgba(52,211,153,0.45)]',
    labelText: 'text-emerald-300',
  },
  amber: {
    ring: 'focus:ring-amber-400/50 focus:border-amber-400/60',
    borderActive: 'border-amber-400/55 shadow-[0_0_24px_-10px_rgba(251,191,36,0.45)]',
    labelText: 'text-amber-300',
  },
};

export function CodeFieldCard({
  id,
  label,
  hint,
  value,
  placeholder,
  isActiveSource = false,
  error = null,
  readOnly = false,
  accent = 'cyan',
  extraHeaderAction,
  subFooter,
  copyLabel,
  copiedLabel,
  activeSourceLabel,
  onChange,
  onCopy,
  multiline = false,
}: CodeFieldCardProps) {
  const [justCopied, setJustCopied] = useState(false);
  const tone = ACCENT_CLASSES[accent];

  const handleCopy = () => {
    if (!value) return;
    onCopy(label, value);
    setJustCopied(true);
    window.setTimeout(() => setJustCopied(false), 1400);
  };

  return (
    <div
      className={`glass-panel glass-panel-hover rounded-xl p-4 flex flex-col gap-3 transition-all ${
        error
          ? 'border-rose-500/60 shadow-[0_0_20px_-10px_rgba(244,63,94,0.4)]'
          : isActiveSource
          ? tone.borderActive
          : ''
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <label
              htmlFor={id}
              className="text-sm font-bold text-slate-100 leading-snug"
            >
              {label}
            </label>
            {isActiveSource && !error && (
              <span className={`text-[11px] font-medium ${tone.labelText}`}>
                · {activeSourceLabel}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{hint}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!value}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-700/70 bg-slate-800/60 text-slate-300 hover:text-white hover:bg-slate-700/70 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {justCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300">{copiedLabel}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>{copyLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Input / Output Field (always LTR for numeric & bit integrity) */}
      <div className="relative">
        {multiline ? (
          <textarea
            id={id}
            dir="ltr"
            rows={2}
            value={value}
            readOnly={readOnly}
            placeholder={placeholder}
            onChange={(e) => onChange?.(e.target.value)}
            spellCheck={false}
            autoComplete="off"
            className={`w-full rounded-lg px-3.5 py-2.5 bg-slate-950/75 border text-slate-100 placeholder:text-slate-600 font-mono text-sm sm:text-[15px] tracking-wider tabular-nums resize-y focus:outline-none focus:ring-2 transition-colors ${
              error
                ? 'border-rose-500/60 focus:ring-rose-500/40'
                : `border-slate-700/60 ${tone.ring}`
            } ${readOnly ? 'cursor-default text-slate-200' : ''}`}
          />
        ) : (
          <input
            id={id}
            type="text"
            dir="ltr"
            value={value}
            readOnly={readOnly}
            placeholder={placeholder}
            onChange={(e) => onChange?.(e.target.value)}
            spellCheck={false}
            autoComplete="off"
            className={`w-full rounded-lg px-3.5 py-2.5 bg-slate-950/75 border text-slate-100 placeholder:text-slate-600 font-mono text-base tracking-wider tabular-nums focus:outline-none focus:ring-2 transition-colors ${
              error
                ? 'border-rose-500/60 focus:ring-rose-500/40'
                : `border-slate-700/60 ${tone.ring}`
            } ${readOnly ? 'cursor-default text-slate-200' : ''}`}
          />
        )}
      </div>

      {/* Smart Validation Error */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 text-xs text-rose-300 bg-rose-500/10 border border-rose-500/25 rounded-lg px-3 py-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Optional Footer Controls / Metadata */}
      {(extraHeaderAction || subFooter) && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-400">
          <div>{extraHeaderAction}</div>
          <div>{subFooter}</div>
        </div>
      )}
    </div>
  );
}
