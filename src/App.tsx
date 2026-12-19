import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Table2,
  Trash2,
  Shuffle,
  Copy,
  Check,
  AlertTriangle,
  Cpu,
} from 'lucide-react';
import { TRANSLATIONS, type Lang } from './i18n/translations';
import {
  computeAllValues,
  formatNibbles,
  parseBase,
  parseComplement,
  parseDigitCode,
  parseGray,
  type BitWidth,
  type FieldId,
  type ParseResult,
} from './utils/converters';
import { LedBitVisualizer } from './components/LedBitVisualizer';
import { CodeFieldCard } from './components/CodeFieldCard';
import { StepVisualizer } from './components/StepVisualizer';
import { TextEncoderPanel } from './components/TextEncoderPanel';
import { CheatSheetModal } from './components/CheatSheetModal';

type SectionTab = 'all' | 'bases' | 'decimalCodes' | 'logic' | 'text';

const PRESETS = [0n, 42n, 127n, 255n, 1024n, 2026n];

export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [activeTab, setActiveTab] = useState<SectionTab>('all');
  const [bitWidth, setBitWidth] = useState<BitWidth>(8);
  const [groupNibbles, setGroupNibbles] = useState<boolean>(true);
  const [cheatSheetOpen, setCheatSheetOpen] = useState<boolean>(false);

  // Core numeric state (default 42 so all visualizations shine immediately)
  const [numericValue, setNumericValue] = useState<bigint | null>(42n);
  const [activeField, setActiveField] = useState<FieldId | null>('decimal');
  const [rawDraft, setRawDraft] = useState<string>('42');
  const [fieldError, setFieldError] = useState<{
    field: FieldId;
    code: NonNullable<ParseResult['errorCode']>;
    detail?: string;
  } | null>(null);

  // Toast feedback state
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const [parityCopied, setParityCopied] = useState<'even' | 'odd' | null>(null);

  const t = TRANSLATIONS[lang];

  // Sync HTML lang, dir, and document title immediately on language change
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.title = t.heroTitle;
  }, [lang, t.dir, t.heroTitle]);

  const showToast = useCallback((message: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const handleCopy = useCallback(
    async (label: string, text: string) => {
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(t.copiedMsg(label));
      } catch {
        // Clipboard fallback for restricted frames
        const area = document.createElement('textarea');
        area.value = text;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
        showToast(t.copiedMsg(label));
      }
    },
    [showToast, t]
  );

  // Compute all derived representations once per value / width update
  const converted = useMemo(
    () => computeAllValues(numericValue, bitWidth),
    [numericValue, bitWidth]
  );

  // Unified handler for editing any supported bidirectional field
  const handleFieldInput = useCallback(
    (field: FieldId, raw: string) => {
      setActiveField(field);
      setRawDraft(raw);

      if (!raw.trim()) {
        setFieldError(null);
        setNumericValue(null);
        return;
      }

      let result: ParseResult;
      switch (field) {
        case 'decimal':
          result = parseBase(raw, 10);
          break;
        case 'binary':
          result = parseBase(raw, 2);
          break;
        case 'octal':
          result = parseBase(raw, 8);
          break;
        case 'hex':
          result = parseBase(raw, 16);
          break;
        case 'bcd8421':
        case 'excess3':
        case 'aiken2421':
        case 'code8421neg':
        case 'twoOfFive':
        case 'biquinary':
          result = parseDigitCode(raw, field);
          break;
        case 'gray':
          result = parseGray(raw);
          break;
        case 'onesComp':
          result = parseComplement(raw, bitWidth, 'ones');
          break;
        case 'twosComp':
          result = parseComplement(raw, bitWidth, 'twos');
          break;
      }

      if (!result.ok && result.errorCode) {
        setFieldError({ field, code: result.errorCode, detail: result.errorDetail });
        return;
      }

      setFieldError(null);
      setNumericValue(result.value);
    },
    [bitWidth]
  );

  // Helper to programmatically load a number (from presets, LEDs, Cheat Sheet, ASCII)
  const loadValue = useCallback(
    (val: bigint, silent = false) => {
      setNumericValue(val);
      setActiveField('decimal');
      setRawDraft(val.toString(10));
      setFieldError(null);
      if (val > 255n && val <= 65535n && bitWidth === 8) {
        setBitWidth(16);
      }
      if (!silent) {
        showToast(t.loadedToast(val.toString(10)));
      }
    },
    [bitWidth, showToast, t]
  );

  const handleClearAll = useCallback(() => {
    setNumericValue(null);
    setActiveField(null);
    setRawDraft('');
    setFieldError(null);
    showToast(t.clearedToast);
  }, [showToast, t]);

  const handleRandom = useCallback(() => {
    const max = bitWidth === 8 ? 255 : 4095;
    const rand = BigInt(Math.floor(Math.random() * (max + 1)));
    loadValue(rand);
  }, [bitWidth, loadValue]);

  // LED bit operations (masked to selected width)
  const handleToggleBit = useCallback(
    (bitIndex: number) => {
      const maxVal = (1n << BigInt(bitWidth)) - 1n;
      const base = (numericValue ?? 0n) & maxVal;
      const next = base ^ (1n << BigInt(bitIndex));
      loadValue(next, true);
    },
    [bitWidth, numericValue, loadValue]
  );

  const handleShiftLeft = useCallback(() => {
    const maxVal = (1n << BigInt(bitWidth)) - 1n;
    const base = (numericValue ?? 0n) & maxVal;
    loadValue((base << 1n) & maxVal, true);
  }, [bitWidth, numericValue, loadValue]);

  const handleShiftRight = useCallback(() => {
    const maxVal = (1n << BigInt(bitWidth)) - 1n;
    const base = (numericValue ?? 0n) & maxVal;
    loadValue(base >> 1n, true);
  }, [bitWidth, numericValue, loadValue]);

  const handleInvert = useCallback(() => {
    const maxVal = (1n << BigInt(bitWidth)) - 1n;
    const base = (numericValue ?? 0n) & maxVal;
    loadValue((~base) & maxVal, true);
  }, [bitWidth, numericValue, loadValue]);

  const handleZero = useCallback(() => {
    loadValue(0n, true);
  }, [loadValue]);

  // Keep error display localized instantaneously when switching AR/TR/EN
  const getErrorFor = (field: FieldId): string | null => {
    if (!fieldError || fieldError.field !== field) return null;
    return t.errors[fieldError.code](fieldError.detail);
  };

  // Show raw draft inside the actively edited field so typing isn't interrupted
  const getDisplayValue = (field: FieldId, computed: string): string => {
    return activeField === field ? rawDraft : computed;
  };

  const sectionTabs: { id: SectionTab; label: string }[] = [
    { id: 'all', label: t.navAll },
    { id: 'bases', label: t.navBases },
    { id: 'decimalCodes', label: t.navDecimalCodes },
    { id: 'logic', label: t.navLogic },
    { id: 'text', label: t.navText },
  ];

  const showSection = (id: Exclude<SectionTab, 'all'>) =>
    activeTab === 'all' || activeTab === id;

  return (
    <div className="min-h-screen flex flex-col lab-grid-bg">
      {/* Top Bar (3 concise zones, single-line, compact for mobile) */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#060b16]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 text-base sm:text-lg font-extrabold tracking-tight text-slate-100 whitespace-nowrap shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400/25 to-violet-500/25 border border-cyan-400/35 flex items-center justify-center text-cyan-300 shrink-0">
              <Cpu className="w-4 h-4" />
            </span>
            <span className="truncate max-w-[155px] sm:max-w-none">{t.brand}</span>
          </a>

          {/* Zone 2: Multi-language Switcher (AR / TR / EN) */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-1 rounded-lg bg-slate-900/90 border border-slate-700/70 shrink-0"
          >
            {(['ar', 'tr', 'en'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`px-2.5 sm:px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wide transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === code
                    ? 'bg-cyan-500/25 text-cyan-100 ring-1 ring-cyan-400/50'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Zone 3: Cheat Sheet primary action */}
          <button
            type="button"
            onClick={() => setCheatSheetOpen(true)}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 transition-all shadow-[0_0_24px_-8px_rgba(56,189,248,0.6)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Table2 className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">{t.cheatSheetBtn}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-9 space-y-8">
        {/* Hero & Quick Presets Toolbar */}
        <section className="space-y-5">
          <div className="max-w-3xl space-y-2.5">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-50 leading-tight [text-wrap:balance]">
              {t.heroTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              {t.heroSubtitle}
            </p>
          </div>

          {/* Quick Presets + Utility Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-400 me-1">
                {t.quickPresets}:
              </span>
              {PRESETS.map((preset) => {
                const isActive = numericValue === preset && !fieldError;
                return (
                  <button
                    key={preset.toString()}
                    type="button"
                    onClick={() => loadValue(preset)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold tabular-nums transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                      isActive
                        ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50'
                        : 'bg-slate-900/70 text-slate-300 border-slate-700/70 hover:border-cyan-400/40 hover:text-white'
                    }`}
                  >
                    {preset.toString()}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRandom}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-violet-200 bg-violet-500/15 hover:bg-violet-500/25 border border-violet-400/35 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{t.randomBtn}</span>
              </button>
              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-200 bg-rose-500/12 hover:bg-rose-500/22 border border-rose-400/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t.clearAll}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Interactive LED Bit Register */}
        <LedBitVisualizer
          value={numericValue}
          bitWidth={bitWidth}
          onChangeBitWidth={setBitWidth}
          onToggleBit={handleToggleBit}
          onShiftLeft={handleShiftLeft}
          onShiftRight={handleShiftRight}
          onInvert={handleInvert}
          onZero={handleZero}
          ascii={converted.ascii}
          t={t}
        />

        {/* Category Filter Tabs */}
        <nav
          aria-label="Converter sections"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-800/80"
        >
          {sectionTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-lg border-b-2 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'border-cyan-400 text-cyan-200 bg-cyan-500/10'
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Section A: Core Number Bases */}
        {showSection('bases') && (
          <section className="space-y-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-100">
                01. {t.sections.bases.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                {t.sections.bases.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CodeFieldCard
                id="field-decimal"
                label={t.fields.decimal.label}
                hint={t.fields.decimal.hint}
                placeholder={t.fields.decimal.placeholder}
                value={getDisplayValue('decimal', converted.decimal)}
                isActiveSource={activeField === 'decimal'}
                error={getErrorFor('decimal')}
                accent="cyan"
                copyLabel={t.copy}
                copiedLabel={t.copied}
                activeSourceLabel={t.activeSource}
                onChange={(val) => handleFieldInput('decimal', val)}
                onCopy={handleCopy}
              />

              <CodeFieldCard
                id="field-binary"
                label={t.fields.binary.label}
                hint={t.fields.binary.hint}
                placeholder={t.fields.binary.placeholder}
                value={getDisplayValue(
                  'binary',
                  groupNibbles ? converted.binaryNibbles : converted.binaryRaw
                )}
                isActiveSource={activeField === 'binary'}
                error={getErrorFor('binary')}
                accent="cyan"
                copyLabel={t.copy}
                copiedLabel={t.copied}
                activeSourceLabel={t.activeSource}
                onChange={(val) => handleFieldInput('binary', val)}
                onCopy={handleCopy}
                extraHeaderAction={
                  <label className="inline-flex items-center gap-2 cursor-pointer select-none text-slate-300 hover:text-white">
                    <input
                      type="checkbox"
                      checked={groupNibbles}
                      onChange={(e) => {
                        setGroupNibbles(e.target.checked);
                        if (activeField === 'binary' && numericValue !== null && !fieldError) {
                          setRawDraft(
                            e.target.checked
                              ? formatNibbles(numericValue.toString(2), true)
                              : numericValue.toString(2)
                          );
                        }
                      }}
                      className="w-3.5 h-3.5 rounded accent-cyan-400 cursor-pointer"
                    />
                    <span>{t.fields.binary.groupNibbles}</span>
                  </label>
                }
              />

              <CodeFieldCard
                id="field-octal"
                label={t.fields.octal.label}
                hint={t.fields.octal.hint}
                placeholder={t.fields.octal.placeholder}
                value={getDisplayValue('octal', converted.octal)}
                isActiveSource={activeField === 'octal'}
                error={getErrorFor('octal')}
                accent="emerald"
                copyLabel={t.copy}
                copiedLabel={t.copied}
                activeSourceLabel={t.activeSource}
                onChange={(val) => handleFieldInput('octal', val)}
                onCopy={handleCopy}
              />

              <CodeFieldCard
                id="field-hex"
                label={t.fields.hex.label}
                hint={t.fields.hex.hint}
                placeholder={t.fields.hex.placeholder}
                value={getDisplayValue('hex', converted.hex)}
                isActiveSource={activeField === 'hex'}
                error={getErrorFor('hex')}
                accent="violet"
                copyLabel={t.copy}
                copiedLabel={t.copied}
                activeSourceLabel={t.activeSource}
                onChange={(val) => handleFieldInput('hex', val)}
                onCopy={handleCopy}
              />
            </div>
          </section>
        )}

        {/* Section B: BCD & Weighted/Non-Weighted Decimal Codes */}
        {showSection('decimalCodes') && (
          <section className="space-y-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-100">
                02. {t.sections.decimalCodes.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                {t.sections.decimalCodes.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <CodeFieldCard
                id="field-bcd8421"
                label={t.fields.bcd8421.label}
                hint={t.fields.bcd8421.hint}
                placeholder={t.fields.bcd8421.placeholder}
                value={getDisplayValue('bcd8421', converted.bcd8421)}
                isActiveSource={activeField === 'bcd8421'}
                error={getErrorFor('bcd8421')}
                accent="cyan"
                copyLabel={t.copy}
                copiedLabel={t.copied}
                activeSourceLabel={t.activeSource}
                onChange={(val) => handleFieldInput('bcd8421', val)}
                onCopy={handleCopy}
              />

              <CodeFieldCard
                id="field-excess3"
                label={t.fields.excess3.label}
                hint={t.fields.excess3.hint}
                placeholder={t.fields.excess3.placeholder}
                value={getDisplayValue('excess3', converted.excess3)}
                isActiveSource={activeField === 'excess3'}
                error={getErrorFor('excess3')}
                accent="violet"
                copyLabel={t.copy}
                copiedLabel={t.copied}
                activeSourceLabel={t.activeSource}
                onChange={(val) => handleFieldInput('excess3', val)}
                onCopy={handleCopy}
              />

              <CodeFieldCard
                id="field-aiken"
                label={t.fields.aiken2421.label}
                hint={t.fields.aiken2421.hint}
                placeholder={t.fields.aiken2421.placeholder}
                value={getDisplayValue('aiken2421', converted.aiken2421)}
                isActiveSource={activeField === 'aiken2421'}
                error={getErrorFor('aiken2421')}
                accent="cyan"
                copyLabel={t.copy}
                copiedLabel={t.copied}
                activeSourceLabel={t.activeSource}
                onChange={(val) => handleFieldInput('aiken2421', val)}
                onCopy={handleCopy}
              />

              <CodeFieldCard
                id="field-8421neg"
                label={t.fields.code8421neg.label}
                hint={t.fields.code8421neg.hint}
                placeholder={t.fields.code8421neg.placeholder}
                value={getDisplayValue('code8421neg', converted.code8421neg)}
                isActiveSource={activeField === 'code8421neg'}
                error={getErrorFor('code8421neg')}
                accent="violet"
                copyLabel={t.copy}
                copiedLabel={t.copied}
                activeSourceLabel={t.activeSource}
                onChange={(val) => handleFieldInput('code8421neg', val)}
                onCopy={handleCopy}
              />

              <CodeFieldCard
                id="field-2of5"
                label={t.fields.twoOfFive.label}
                hint={t.fields.twoOfFive.hint}
                placeholder={t.fields.twoOfFive.placeholder}
                value={getDisplayValue('twoOfFive', converted.twoOfFive)}
                isActiveSource={activeField === 'twoOfFive'}
                error={getErrorFor('twoOfFive')}
                accent="emerald"
                copyLabel={t.copy}
                copiedLabel={t.copied}
                activeSourceLabel={t.activeSource}
                onChange={(val) => handleFieldInput('twoOfFive', val)}
                onCopy={handleCopy}
              />

              <CodeFieldCard
                id="field-biquinary"
                label={t.fields.biquinary.label}
                hint={t.fields.biquinary.hint}
                placeholder={t.fields.biquinary.placeholder}
                value={getDisplayValue('biquinary', converted.biquinary)}
                isActiveSource={activeField === 'biquinary'}
                error={getErrorFor('biquinary')}
                accent="amber"
                copyLabel={t.copy}
                copiedLabel={t.copied}
                activeSourceLabel={t.activeSource}
                onChange={(val) => handleFieldInput('biquinary', val)}
                onCopy={handleCopy}
              />
            </div>
          </section>
        )}

        {/* Section C: Gray Code, Complements & Parity Bits */}
        {showSection('logic') && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-100">
                  03. {t.sections.logic.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {t.sections.logic.subtitle}
                </p>
              </div>

              <div className="inline-flex items-center gap-2 text-xs text-slate-400 shrink-0">
                <span>{t.parity.bitWidthLabel}:</span>
                <div className="inline-flex p-1 rounded-lg bg-slate-900/90 border border-slate-700/60">
                  {([8, 16] as BitWidth[]).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setBitWidth(w)}
                      className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        bitWidth === w
                          ? 'bg-violet-500/25 text-violet-100 ring-1 ring-violet-400/40'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {w}-bit
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {numericValue !== null && !converted.complements.fits && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-amber-300" />
                  <span>{t.parity.overflowTitle(bitWidth)}</span>
                </div>
                {bitWidth === 8 && (
                  <button
                    type="button"
                    onClick={() => setBitWidth(16)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-100 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 cursor-pointer self-start sm:self-center"
                  >
                    {t.parity.overflowAction}
                  </button>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <CodeFieldCard
                id="field-gray"
                label={t.fields.gray.label}
                hint={t.fields.gray.hint}
                placeholder={t.fields.gray.placeholder}
                value={getDisplayValue(
                  'gray',
                  groupNibbles ? converted.grayNibbles : converted.gray
                )}
                isActiveSource={activeField === 'gray'}
                error={getErrorFor('gray')}
                accent="violet"
                copyLabel={t.copy}
                copiedLabel={t.copied}
                activeSourceLabel={t.activeSource}
                onChange={(val) => handleFieldInput('gray', val)}
                onCopy={handleCopy}
              />

              <CodeFieldCard
                id="field-ones-comp"
                label={`${t.fields.onesComp.label} (${bitWidth}-bit)`}
                hint={t.fields.onesComp.hint}
                placeholder={t.fields.onesComp.placeholder}
                value={getDisplayValue(
                  'onesComp',
                  converted.complements.fits
                    ? formatNibbles(converted.complements.onesComp)
                    : ''
                )}
                isActiveSource={activeField === 'onesComp'}
                error={getErrorFor('onesComp')}
                accent="cyan"
                copyLabel={t.copy}
                copiedLabel={t.copied}
                activeSourceLabel={t.activeSource}
                onChange={(val) => handleFieldInput('onesComp', val)}
                onCopy={handleCopy}
                subFooter={
                  converted.complements.fits &&
                  converted.complements.signedOnesValue !== null ? (
                    <span>
                      {t.fields.onesComp.signedLabel}:{' '}
                      <strong dir="ltr" className="font-mono text-cyan-300">
                        {converted.complements.signedOnesValue.toString(10)}
                      </strong>
                    </span>
                  ) : null
                }
              />

              <CodeFieldCard
                id="field-twos-comp"
                label={`${t.fields.twosComp.label} (${bitWidth}-bit)`}
                hint={t.fields.twosComp.hint}
                placeholder={t.fields.twosComp.placeholder}
                value={getDisplayValue(
                  'twosComp',
                  converted.complements.fits
                    ? formatNibbles(converted.complements.twosComp)
                    : ''
                )}
                isActiveSource={activeField === 'twosComp'}
                error={getErrorFor('twosComp')}
                accent="emerald"
                copyLabel={t.copy}
                copiedLabel={t.copied}
                activeSourceLabel={t.activeSource}
                onChange={(val) => handleFieldInput('twosComp', val)}
                onCopy={handleCopy}
                subFooter={
                  converted.complements.fits &&
                  converted.complements.signedTwosValue !== null ? (
                    <span>
                      {t.fields.twosComp.signedLabel}:{' '}
                      <strong dir="ltr" className="font-mono text-emerald-300">
                        {converted.complements.signedTwosValue.toString(10)}
                      </strong>
                    </span>
                  ) : null
                }
              />
            </div>

            {/* Even & Odd Parity Cards */}
            <div className="glass-panel rounded-xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-100">
                    {t.parity.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{t.parity.subtitle}</p>
                </div>
                {numericValue !== null && (
                  <div className="text-xs text-slate-300">
                    {t.parity.onesCount}:{' '}
                    <span className="font-mono font-bold text-cyan-300">
                      {converted.parity.onesCount}
                    </span>{' '}
                    ({converted.parity.isEven ? t.parity.evenCount : t.parity.oddCount})
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {([
                  {
                    key: 'even' as const,
                    label: t.parity.evenLabel,
                    desc: t.parity.evenDesc,
                    bit: converted.parity.evenParityBit,
                    frame: converted.parity.evenFrame,
                    colorText: 'text-emerald-300',
                    colorBox: 'bg-emerald-500/12 border-emerald-400/35',
                  },
                  {
                    key: 'odd' as const,
                    label: t.parity.oddLabel,
                    desc: t.parity.oddDesc,
                    bit: converted.parity.oddParityBit,
                    frame: converted.parity.oddFrame,
                    colorText: 'text-violet-300',
                    colorBox: 'bg-violet-500/12 border-violet-400/35',
                  },
                ]).map((item) => (
                  <div
                    key={item.key}
                    className="rounded-xl bg-slate-950/60 border border-slate-800/90 p-4 flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="text-sm font-bold text-slate-100">{item.label}</div>
                        <div className="text-xs text-slate-400">{item.desc}</div>
                      </div>
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center font-mono text-xl font-extrabold shrink-0 ${item.colorBox} ${item.colorText}`}
                      >
                        {item.bit || '—'}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/70">
                      <div className="min-w-0">
                        <div className="text-[11px] text-slate-500 mb-0.5">
                          {t.parity.transmittedFrame}
                        </div>
                        <div dir="ltr" className="font-mono text-xs sm:text-sm text-slate-200 truncate">
                          {item.frame ? (
                            <>
                              <span>{converted.binaryRaw}</span>
                              <span className={`font-bold ${item.colorText}`}> [{item.bit}]</span>
                            </>
                          ) : (
                            '—'
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={!item.bit}
                        onClick={() => {
                          handleCopy(item.label, `${converted.binaryRaw}${item.bit}`);
                          setParityCopied(item.key);
                          window.setTimeout(() => setParityCopied(null), 1300);
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 bg-slate-800/70 hover:bg-slate-700/80 border border-slate-700/70 disabled:opacity-40 cursor-pointer shrink-0 whitespace-nowrap"
                      >
                        {parityCopied === item.key ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-300">{t.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{t.copy}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section D: ASCII & UTF-8 Text / Base64 Encoding */}
        {showSection('text') && (
          <section className="space-y-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-100">
                04. {t.sections.text.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                {t.sections.text.subtitle}
              </p>
            </div>
            <TextEncoderPanel
              activeValue={numericValue}
              asciiInfo={converted.ascii}
              onLoadDecimal={(val) => loadValue(val)}
              onCopy={handleCopy}
              t={t}
            />
          </section>
        )}

        {/* Step-by-Step Mathematical Visualizer */}
        <StepVisualizer value={numericValue} bitWidth={bitWidth} t={t} />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-800/70 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 text-center text-xs text-slate-500">
          {t.footerNote}
        </div>
      </footer>

      {/* Searchable Reference Cheat Sheet Modal */}
      <CheatSheetModal
        open={cheatSheetOpen}
        onClose={() => setCheatSheetOpen(false)}
        onSelectDecimal={(val) => loadValue(val)}
        t={t}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900/95 border border-cyan-400/45 text-cyan-100 text-xs sm:text-sm font-semibold shadow-[0_14px_40px_-10px_rgba(0,0,0,0.8)] flex items-center gap-2 backdrop-blur-md whitespace-nowrap"
        >
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
