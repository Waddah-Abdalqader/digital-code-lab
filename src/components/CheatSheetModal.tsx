import { useEffect, useMemo, useState } from 'react';
import { X, Search } from 'lucide-react';
import { buildCheatSheetRows } from '../utils/converters';
import type { Translations } from '../i18n/translations';

interface CheatSheetModalProps {
  open: boolean;
  onClose: () => void;
  onSelectDecimal: (val: bigint) => void;
  t: Translations;
}

export function CheatSheetModal({
  open,
  onClose,
  onSelectDecimal,
  t,
}: CheatSheetModalProps) {
  const [query, setQuery] = useState('');
  const [range, setRange] = useState<9 | 15>(15);

  const allRows = useMemo(() => buildCheatSheetRows(), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allRows.filter((row) => {
      if (row.dec > range) return false;
      if (!q) return true;
      return [
        String(row.dec),
        row.bin,
        row.oct,
        row.hex,
        row.gray,
        row.bcd8421,
        row.excess3,
        row.aiken2421,
        row.code8421neg,
        row.twoOfFive,
        row.biquinary,
        row.ascii,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [allRows, query, range]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.cheatSheet.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-panel rounded-2xl w-full max-w-6xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-slate-700/70">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-6 border-b border-slate-800/80">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-100">
              {t.cheatSheet.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {t.cheatSheet.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cheatSheet.close}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Range Filter Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 sm:px-6 border-b border-slate-800/70 bg-slate-900/40">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.cheatSheet.searchPlaceholder}
              className="w-full rounded-lg ps-10 pe-3.5 py-2 bg-slate-950/80 border border-slate-700/60 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            />
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-950/75 border border-slate-800 self-start sm:self-center">
            <button
              type="button"
              onClick={() => setRange(9)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                range === 9
                  ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.cheatSheet.range0to9}
            </button>
            <button
              type="button"
              onClick={() => setRange(15)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                range === 15
                  ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.cheatSheet.range0to15}
            </button>
          </div>
        </div>

        {/* Scrollable Comparison Table */}
        <div className="overflow-auto flex-1">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-400">
              {t.cheatSheet.noResults}
            </div>
          ) : (
            <table dir="ltr" className="w-full text-xs sm:text-sm font-mono tabular-nums text-left border-collapse">
              <thead className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur border-b border-slate-700/80 text-[11px] sm:text-xs text-slate-400">
                <tr>
                  <th className="py-3 px-3 font-semibold text-cyan-300">{t.cheatSheet.cols.dec}</th>
                  <th className="py-3 px-3 font-semibold">{t.cheatSheet.cols.bin}</th>
                  <th className="py-3 px-3 font-semibold">{t.cheatSheet.cols.oct}</th>
                  <th className="py-3 px-3 font-semibold text-violet-300">{t.cheatSheet.cols.hex}</th>
                  <th className="py-3 px-3 font-semibold">{t.cheatSheet.cols.gray}</th>
                  <th className="py-3 px-3 font-semibold">{t.cheatSheet.cols.bcd8421}</th>
                  <th className="py-3 px-3 font-semibold">{t.cheatSheet.cols.excess3}</th>
                  <th className="py-3 px-3 font-semibold">{t.cheatSheet.cols.aiken2421}</th>
                  <th className="py-3 px-3 font-semibold">{t.cheatSheet.cols.code8421neg}</th>
                  <th className="py-3 px-3 font-semibold text-emerald-300">{t.cheatSheet.cols.twoOfFive}</th>
                  <th className="py-3 px-3 font-semibold text-amber-200">{t.cheatSheet.cols.biquinary}</th>
                  <th className="py-3 px-3 font-semibold">{t.cheatSheet.cols.ascii}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filtered.map((row) => (
                  <tr
                    key={row.dec}
                    onClick={() => {
                      onSelectDecimal(BigInt(row.dec));
                      onClose();
                    }}
                    title={t.cheatSheet.loadHint}
                    className="hover:bg-cyan-500/10 cursor-pointer transition-colors"
                  >
                    <td className="py-2.5 px-3 font-bold text-cyan-300">{row.dec}</td>
                    <td className="py-2.5 px-3 text-slate-200">{row.bin}</td>
                    <td className="py-2.5 px-3 text-slate-300">{row.oct}</td>
                    <td className="py-2.5 px-3 font-bold text-violet-300">{row.hex}</td>
                    <td className="py-2.5 px-3 text-slate-200">{row.gray}</td>
                    <td className="py-2.5 px-3 text-slate-300 whitespace-nowrap">{row.bcd8421}</td>
                    <td className="py-2.5 px-3 text-slate-300 whitespace-nowrap">{row.excess3}</td>
                    <td className="py-2.5 px-3 text-slate-300 whitespace-nowrap">{row.aiken2421}</td>
                    <td className="py-2.5 px-3 text-slate-300 whitespace-nowrap">{row.code8421neg}</td>
                    <td className="py-2.5 px-3 text-emerald-300 whitespace-nowrap">{row.twoOfFive}</td>
                    <td className="py-2.5 px-3 text-amber-200 whitespace-nowrap">{row.biquinary}</td>
                    <td className="py-2.5 px-3 text-slate-400">{row.ascii}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-4 px-5 py-3 sm:px-6 border-t border-slate-800/80 bg-slate-900/50 text-xs text-slate-400">
          <span>{t.cheatSheet.loadHint}</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
          >
            {t.cheatSheet.close}
          </button>
        </div>
      </div>
    </div>
  );
}
