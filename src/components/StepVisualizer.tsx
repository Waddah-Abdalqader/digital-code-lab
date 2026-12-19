import { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowUp, BookOpenCheck } from 'lucide-react';
import {
  CODE_TABLES,
  computeComplements,
  computeParity,
  formatNibbles,
  getBinaryWeightTerms,
  getDivisionSteps,
  getGrayXorSteps,
  type BitWidth,
} from '../utils/converters';
import type { Translations } from '../i18n/translations';

type StepTab = 'division' | 'weights' | 'decimalCodes' | 'gray' | 'complements';

interface StepVisualizerProps {
  value: bigint | null;
  bitWidth: BitWidth;
  t: Translations;
}

export function StepVisualizer({ value, bitWidth, t }: StepVisualizerProps) {
  const [open, setOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<StepTab>('division');
  const [divBase, setDivBase] = useState<2 | 8 | 16>(2);

  const tabs: { id: StepTab; label: string }[] = [
    { id: 'division', label: t.steps.tabDivision },
    { id: 'weights', label: t.steps.tabWeights },
    { id: 'decimalCodes', label: t.steps.tabDecimalCodes },
    { id: 'gray', label: t.steps.tabGray },
    { id: 'complements', label: t.steps.tabComplements },
  ];

  const divisionSteps = value !== null ? getDivisionSteps(value, divBase) : [];
  const weightTerms = value !== null ? getBinaryWeightTerms(value) : [];
  const graySteps = value !== null ? getGrayXorSteps(value) : [];
  const digits = value !== null ? value.toString(10).split('').map(Number) : [];
  const complements = computeComplements(value, bitWidth);
  const parity = computeParity(value);

  const divResult =
    value !== null ? value.toString(divBase).toUpperCase() : '';

  return (
    <section
      aria-label={t.steps.title}
      className="glass-panel rounded-2xl overflow-hidden"
    >
      {/* Collapsible Header Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 text-start hover:bg-slate-800/35 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300 shrink-0">
            <BookOpenCheck className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-slate-100">
              {t.steps.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 truncate">
              {t.steps.subtitle}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 bg-slate-800/70 border border-slate-700/60 shrink-0 whitespace-nowrap">
          <span>{open ? t.steps.collapse : t.steps.expand}</span>
          {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </span>
      </button>

      {/* Expandable Body */}
      {open && (
        <div className="border-t border-slate-800/80 px-5 py-5 sm:px-6 space-y-5">
          {value === null ? (
            <p className="text-sm text-slate-400 text-center py-6">
              {t.steps.emptyState}
            </p>
          ) : (
            <>
              {/* Tab Bar */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-violet-500/20 text-violet-100 border border-violet-400/45'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* 1. Repeated Division */}
              {activeTab === 'division' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-950/70 border border-slate-800">
                      {([
                        { b: 2, label: t.steps.divBaseBinary },
                        { b: 8, label: t.steps.divBaseOctal },
                        { b: 16, label: t.steps.divBaseHex },
                      ] as const).map((item) => (
                        <button
                          key={item.b}
                          type="button"
                          onClick={() => setDivBase(item.b)}
                          className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            divBase === item.b
                              ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/40'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-xs sm:text-sm">
                      <span className="text-slate-400">{t.steps.resultLabel}:</span>
                      <span
                        dir="ltr"
                        className="font-mono font-bold text-cyan-300 px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-400/25"
                      >
                        ({value.toString(10)})₁₀ = ({divBase === 2 ? formatNibbles(divResult) : divResult}){divBase === 2 ? '₂' : divBase === 8 ? '₈' : '₁₆'}
                      </span>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-slate-800/90 bg-slate-950/50">
                    <table dir="ltr" className="w-full text-sm font-mono tabular-nums text-left">
                      <thead className="bg-slate-900/90 text-xs text-slate-400 border-b border-slate-800">
                        <tr>
                          <th className="py-2.5 px-4 font-semibold">{t.steps.colDividend}</th>
                          <th className="py-2.5 px-4 font-semibold">{t.steps.colDivisor}</th>
                          <th className="py-2.5 px-4 font-semibold">{t.steps.colQuotient}</th>
                          <th className="py-2.5 px-4 font-semibold text-cyan-300">{t.steps.colRemainder}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60">
                        {divisionSteps.map((step, i) => (
                          <tr key={i} className="hover:bg-slate-800/30">
                            <td className="py-2 px-4 text-slate-200">{step.dividend}</td>
                            <td className="py-2 px-4 text-slate-400">÷ {step.divisor}</td>
                            <td className="py-2 px-4 text-slate-300">{step.quotient}</td>
                            <td className="py-2 px-4 font-bold text-cyan-300">
                              {step.remainder}
                              {divBase === 16 && Number(step.remainder) >= 10 && (
                                <span className="text-violet-300 ml-2">→ {step.remainderDigit}</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <p className="flex items-center gap-2 text-xs text-slate-400">
                    <ArrowUp className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{t.steps.readUpNote}</span>
                  </p>
                </div>
              )}

              {/* 2. Positional Weights */}
              {activeTab === 'weights' && (
                <div className="space-y-4">
                  <div className="overflow-x-auto rounded-xl border border-slate-800/90 bg-slate-950/50">
                    <table dir="ltr" className="w-full text-sm font-mono tabular-nums text-left">
                      <thead className="bg-slate-900/90 text-xs text-slate-400 border-b border-slate-800">
                        <tr>
                          <th className="py-2.5 px-4 font-semibold">{t.steps.colBit}</th>
                          <th className="py-2.5 px-4 font-semibold">{t.steps.colPower}</th>
                          <th className="py-2.5 px-4 font-semibold">{t.steps.colWeight}</th>
                          <th className="py-2.5 px-4 font-semibold text-emerald-300">{t.steps.colContribution}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60">
                        {weightTerms.slice(0, 32).map((term, idx) => (
                          <tr
                            key={idx}
                            className={term.bit === '1' ? 'bg-emerald-500/6' : 'text-slate-500'}
                          >
                            <td className={`py-2 px-4 font-bold ${term.bit === '1' ? 'text-cyan-300' : 'text-slate-500'}`}>
                              {term.bit}
                            </td>
                            <td className="py-2 px-4">2^{term.power}</td>
                            <td className="py-2 px-4">{term.weight}</td>
                            <td className={`py-2 px-4 font-bold ${term.bit === '1' ? 'text-emerald-300' : 'text-slate-600'}`}>
                              {term.bit === '1' ? `+ ${term.contribution}` : '0'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-xs sm:text-sm">
                    <span className="text-emerald-200 font-medium">{t.steps.sumTotal}</span>
                    <span dir="ltr" className="font-mono font-bold text-emerald-300 tabular-nums">
                      {weightTerms
                        .filter((term) => term.bit === '1')
                        .slice(0, 10)
                        .map((term) => term.weight)
                        .join(' + ') || '0'}
                      {weightTerms.filter((term) => term.bit === '1').length > 10 ? ' + …' : ''}
                      {' = '}
                      {value.toString(10)}
                    </span>
                  </div>
                </div>
              )}

              {/* 3. Decimal Codes Breakdown */}
              {activeTab === 'decimalCodes' && (
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm text-slate-400">{t.steps.digitFormulaNote}</p>
                  <div className="overflow-x-auto rounded-xl border border-slate-800/90 bg-slate-950/50">
                    <table dir="ltr" className="w-full text-xs sm:text-sm font-mono tabular-nums text-left">
                      <thead className="bg-slate-900/90 text-xs text-slate-400 border-b border-slate-800">
                        <tr>
                          <th className="py-2.5 px-3 font-semibold text-cyan-300">{t.steps.colDigit}</th>
                          <th className="py-2.5 px-3 font-semibold">{t.steps.colCode8421}</th>
                          <th className="py-2.5 px-3 font-semibold">{t.steps.colExcess3}</th>
                          <th className="py-2.5 px-3 font-semibold">{t.steps.colAiken}</th>
                          <th className="py-2.5 px-3 font-semibold">{t.steps.col8421Neg}</th>
                          <th className="py-2.5 px-3 font-semibold">{t.steps.col2of5}</th>
                          <th className="py-2.5 px-3 font-semibold">{t.steps.colBiquinary}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60">
                        {digits.slice(0, 24).map((d, idx) => (
                          <tr key={idx} className="hover:bg-slate-800/30">
                            <td className="py-2.5 px-3 font-bold text-cyan-300">{d}</td>
                            <td className="py-2.5 px-3 text-slate-200">{CODE_TABLES.bcd8421[d]}</td>
                            <td className="py-2.5 px-3 text-violet-300">
                              {CODE_TABLES.excess3[d]}
                              <span className="text-[11px] text-slate-500 ml-1.5">({d}+3={d + 3})</span>
                            </td>
                            <td className="py-2.5 px-3 text-slate-200">{CODE_TABLES.aiken2421[d]}</td>
                            <td className="py-2.5 px-3 text-slate-200">{CODE_TABLES.code8421neg[d]}</td>
                            <td className="py-2.5 px-3 text-emerald-300">{CODE_TABLES.twoOfFive[d]}</td>
                            <td className="py-2.5 px-3 text-amber-200">{CODE_TABLES.biquinary[d]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 4. Gray Code XOR Steps */}
              {activeTab === 'gray' && (
                <div className="space-y-4">
                  <div className="space-y-1 text-xs sm:text-sm text-slate-300">
                    <p className="font-semibold text-violet-200">{t.steps.grayFormulaTitle}</p>
                    <p className="text-slate-400">1. {t.steps.grayRule1}</p>
                    <p className="text-slate-400">2. {t.steps.grayRule2}</p>
                  </div>

                  <div dir="ltr" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {graySteps.slice(0, 24).map((step) => (
                      <div
                        key={step.index}
                        className="rounded-xl bg-slate-950/65 border border-slate-800/90 px-3.5 py-2.5 flex items-center justify-between font-mono text-xs sm:text-sm"
                      >
                        <div className="text-slate-300">
                          <span className="text-slate-500 mr-2">{step.formula}</span>
                          {step.rightBit === null ? (
                            <span className="text-cyan-300">{step.leftBit}</span>
                          ) : (
                            <span>
                              <span className="text-cyan-300">{step.leftBit}</span>
                              <span className="text-violet-400 mx-1">⊕</span>
                              <span className="text-cyan-300">{step.rightBit}</span>
                            </span>
                          )}
                        </div>
                        <span className="font-bold text-emerald-300">= {step.resultBit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. Complements & Parity Steps */}
              {activeTab === 'complements' && (
                <div className="space-y-4">
                  {complements.fits ? (
                    <div className="space-y-3 rounded-xl bg-slate-950/55 border border-slate-800/90 p-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
                        <span className="text-slate-400">{t.steps.compOriginal} ({bitWidth}-bit)</span>
                        <span dir="ltr" className="font-mono font-semibold text-cyan-300 tracking-widest">
                          {formatNibbles(complements.paddedBinary)}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm pt-2 border-t border-slate-800/70">
                        <span className="text-slate-300">{t.steps.compStep1}</span>
                        <span dir="ltr" className="font-mono font-semibold text-violet-300 tracking-widest">
                          {formatNibbles(complements.onesComp)}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm pt-2 border-t border-slate-800/70">
                        <span className="text-slate-300">{t.steps.compStep2}</span>
                        <span dir="ltr" className="font-mono font-bold text-emerald-300 tracking-widest">
                          {formatNibbles(complements.twosComp)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 pt-1">{t.steps.compStep2Note}</p>
                    </div>
                  ) : (
                    <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-4 text-xs sm:text-sm text-amber-200">
                      {t.parity.overflowTitle(bitWidth)}
                    </div>
                  )}

                  <div className="rounded-xl bg-slate-950/55 border border-slate-800/90 p-4 space-y-2">
                    <h3 className="text-sm font-bold text-slate-200">{t.steps.parityStepTitle}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {t.steps.parityStepDesc(parity.onesCount, parity.isEven)}
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
