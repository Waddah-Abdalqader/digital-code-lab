import { AlertTriangle, RotateCcw, ArrowLeft, ArrowRight, FlipHorizontal2 } from 'lucide-react';
import type { BitWidth, AsciiInfo } from '../utils/converters';
import type { Translations } from '../i18n/translations';

interface LedBitVisualizerProps {
  value: bigint | null;
  bitWidth: BitWidth;
  onChangeBitWidth: (width: BitWidth) => void;
  onToggleBit: (bitIndex: number) => void;
  onShiftLeft: () => void;
  onShiftRight: () => void;
  onInvert: () => void;
  onZero: () => void;
  ascii: AsciiInfo | null;
  t: Translations;
}

export function LedBitVisualizer({
  value,
  bitWidth,
  onChangeBitWidth,
  onToggleBit,
  onShiftLeft,
  onShiftRight,
  onInvert,
  onZero,
  ascii,
  t,
}: LedBitVisualizerProps) {
  const maxVal = (1n << BigInt(bitWidth)) - 1n;
  const activeVal = value ?? 0n;
  const isOverflow = value !== null && value > maxVal;
  const maskedVal = activeVal & maxVal;

  // Build MSB-to-LSB bit array
  const bits = Array.from({ length: bitWidth }, (_, idx) => {
    const bitIndex = bitWidth - 1 - idx;
    const isOn = ((maskedVal >> BigInt(bitIndex)) & 1n) === 1n;
    const weight = 1 << bitIndex;
    return { bitIndex, isOn, weight };
  });

  // Group into 4-bit nibbles for visual clarity
  const nibbleGroups: typeof bits[] = [];
  for (let i = 0; i < bits.length; i += 4) {
    nibbleGroups.push(bits.slice(i, i + 4));
  }

  return (
    <section
      aria-label={t.led.title}
      className="glass-panel rounded-2xl p-5 sm:p-6 shadow-[0_20px_50px_-24px_rgba(2,6,23,0.9)]"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-5">
        <div className="min-w-0">
          <h2 className="text-lg sm:text-xl font-bold text-slate-100 tracking-tight">
            {t.led.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {t.led.subtitle}
          </p>
        </div>

        {/* Bit width switch + manipulation actions */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div
            className="inline-flex items-center p-1 rounded-lg bg-slate-900/90 border border-slate-700/60"
            role="group"
            aria-label={t.parity.bitWidthLabel}
          >
            {([8, 16] as BitWidth[]).map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => onChangeBitWidth(w)}
                className={`px-3 py-1.5 text-xs font-semibold font-mono rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  bitWidth === w
                    ? 'bg-cyan-500/20 text-cyan-200 shadow-sm ring-1 ring-cyan-400/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {w}-bit
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onShiftLeft}
              title={t.led.shiftLeft}
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-slate-300 bg-slate-800/70 hover:bg-slate-700/80 border border-slate-700/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="font-mono">&lt;&lt;</span>
            </button>
            <button
              type="button"
              onClick={onShiftRight}
              title={t.led.shiftRight}
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-slate-300 bg-slate-800/70 hover:bg-slate-700/80 border border-slate-700/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="font-mono">&gt;&gt;</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onInvert}
              title={t.led.invert}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-violet-200 bg-violet-500/15 hover:bg-violet-500/25 border border-violet-400/30 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FlipHorizontal2 className="w-3.5 h-3.5" />
              <span>{t.led.invert}</span>
            </button>
            <button
              type="button"
              onClick={onZero}
              title={t.led.zero}
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-slate-300 bg-slate-800/70 hover:bg-slate-700/80 border border-slate-700/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.led.zero}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Overflow Alert */}
      {isOverflow && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs sm:text-sm">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
            <span>{t.led.overflowWarn(bitWidth, maxVal.toString(10))}</span>
          </div>
          {bitWidth === 8 && (
            <button
              type="button"
              onClick={() => onChangeBitWidth(16)}
              className="px-3 py-1.5 text-xs font-semibold text-amber-100 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
            >
              {t.led.expandTo16}
            </button>
          )}
        </div>
      )}

      {/* Interactive LED Strip (ALWAYS LTR so MSB is on left and LSB on right) */}
      <div dir="ltr" className="overflow-x-auto pb-2">
        <div className={`flex items-stretch justify-center gap-3 sm:gap-4 ${bitWidth === 16 ? 'min-w-[820px]' : 'min-w-[440px]'}`}>
          {nibbleGroups.map((group, gIdx) => (
            <div
              key={gIdx}
              className="flex-1 flex flex-col gap-2 px-2.5 py-3 rounded-xl bg-slate-950/60 border border-slate-800/80"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 px-1">
                <span>{gIdx === 0 ? t.led.msb : `N${nibbleGroups.length - 1 - gIdx}`}</span>
                <span className="text-slate-400">
                  {group.map((b) => (b.isOn ? '1' : '0')).join('')}
                  {' · '}
                  {parseInt(group.map((b) => (b.isOn ? '1' : '0')).join(''), 2)
                    .toString(16)
                    .toUpperCase()}
                  h
                </span>
                {gIdx === nibbleGroups.length - 1 && <span>{t.led.lsb}</span>}
              </div>

              <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                {group.map((bit) => (
                  <button
                    key={bit.bitIndex}
                    type="button"
                    onClick={() => onToggleBit(bit.bitIndex)}
                    aria-pressed={bit.isOn}
                    aria-label={`Bit ${bit.bitIndex} (${bit.weight}): ${bit.isOn ? t.led.bitOn : t.led.bitOff}`}
                    className={`group flex flex-col items-center gap-2 py-2.5 px-1 rounded-lg border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      bit.isOn
                        ? 'bg-cyan-500/12 border-cyan-400/45 text-cyan-100'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-600/80 text-slate-400'
                    }`}
                  >
                    <span className="text-[11px] font-mono text-slate-500 group-hover:text-slate-300">
                      b{bit.bitIndex}
                    </span>

                    {/* LED Lamp Diode */}
                    <span
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-mono text-sm font-bold transition-all duration-150 ${
                        bit.isOn
                          ? 'led-on text-slate-950 scale-105'
                          : 'led-off text-slate-500 group-hover:text-slate-300'
                      }`}
                    >
                      {bit.isOn ? '1' : '0'}
                    </span>

                    {/* Positional weight */}
                    <span
                      className={`text-[11px] font-mono tabular-nums ${
                        bit.isOn ? 'text-cyan-300 font-semibold' : 'text-slate-500'
                      }`}
                    >
                      {bit.weight}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Summary Strip */}
      <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-slate-400">{t.led.totalSum}:</span>
            <span dir="ltr" className="font-mono font-bold text-base text-cyan-300 tabular-nums">
              {maskedVal.toString(10)}
            </span>
          </div>
          <span aria-hidden="true" className="text-slate-700 hidden sm:inline">·</span>
          <div className="flex items-baseline gap-2">
            <span className="text-slate-400">Hex:</span>
            <span dir="ltr" className="font-mono font-semibold text-violet-300 tabular-nums">
              0x{maskedVal.toString(16).toUpperCase().padStart(bitWidth / 4, '0')}
            </span>
          </div>
          <span aria-hidden="true" className="text-slate-700 hidden sm:inline">·</span>
          <div className="flex items-baseline gap-2">
            <span className="text-slate-400">Oct:</span>
            <span dir="ltr" className="font-mono font-semibold text-emerald-300 tabular-nums">
              0o{maskedVal.toString(8)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>{t.led.asciiPreview}:</span>
          {ascii && ascii.inRange ? (
            <span className="font-mono font-semibold text-emerald-300">
              {ascii.printable ? `'${ascii.display}'` : `${ascii.display} (${t.led.nonPrintable})`}
            </span>
          ) : (
            <span className="text-slate-500">{t.led.outOfAscii}</span>
          )}
        </div>
      </div>
    </section>
  );
}
