import { useState } from 'react';
import { Copy, Check, ArrowUpRight, AlertCircle } from 'lucide-react';
import {
  decodeBase64ToText,
  encodeText,
  type AsciiInfo,
} from '../utils/converters';
import type { Translations } from '../i18n/translations';

interface TextEncoderPanelProps {
  activeValue: bigint | null;
  asciiInfo: AsciiInfo | null;
  onLoadDecimal: (val: bigint) => void;
  onCopy: (label: string, val: string) => void;
  t: Translations;
}

export function TextEncoderPanel({
  activeValue,
  asciiInfo,
  onLoadDecimal,
  onCopy,
  t,
}: TextEncoderPanelProps) {
  const [textInput, setTextInput] = useState('Hello');
  const [b64Input, setB64Input] = useState('');
  const [b64Error, setB64Error] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const encoded = encodeText(textInput);

  const handleCopy = (key: string, label: string, val: string) => {
    if (!val) return;
    onCopy(label, val);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1300);
  };

  const handleDecodeB64 = () => {
    const decoded = decodeBase64ToText(b64Input);
    if (decoded === null) {
      setB64Error(true);
      return;
    }
    setB64Error(false);
    setTextInput(decoded);
  };

  return (
    <div className="space-y-5">
      {/* Live ASCII readout for the active lab number */}
      <div className="glass-panel rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-slate-100">{t.textEncoder.asciiBoxTitle}</h3>
          {activeValue === null ? (
            <p className="text-xs sm:text-sm text-slate-400">{t.textEncoder.asciiBoxEmpty}</p>
          ) : asciiInfo?.inRange ? (
            <p className="text-xs sm:text-sm text-slate-400">
              {asciiInfo.printable ? t.textEncoder.asciiPrintable : t.textEncoder.asciiControl}
              {' · '}
              <span dir="ltr" className="font-mono text-slate-300">{asciiInfo.description}</span>
            </p>
          ) : (
            <p className="text-xs sm:text-sm text-amber-300/90">{t.textEncoder.asciiOutOfRange}</p>
          )}
        </div>

        <div
          dir="ltr"
          className="min-w-[84px] h-16 px-4 rounded-xl bg-slate-950/80 border border-slate-700/70 flex items-center justify-center font-mono text-2xl font-bold text-emerald-300 shrink-0"
        >
          {activeValue !== null && asciiInfo?.inRange ? asciiInfo.display : '—'}
        </div>
      </div>

      {/* Main Text ↔ Bytes / Base64 Encoder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Input Text & Base64 Decode */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="text-encoder-input" className="text-sm font-bold text-slate-100">
                {t.textEncoder.inputLabel}
              </label>
              <button
                type="button"
                onClick={() => setTextInput('Digital Lab 2026')}
                className="text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
              >
                {t.textEncoder.sampleText}
              </button>
            </div>

            <textarea
              id="text-encoder-input"
              rows={3}
              value={textInput}
              onChange={(e) => {
                setTextInput(e.target.value);
                setB64Error(false);
              }}
              placeholder={t.textEncoder.inputPlaceholder}
              className="w-full rounded-lg px-3.5 py-2.5 bg-slate-950/75 border border-slate-700/60 text-slate-100 placeholder:text-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/60 resize-y"
            />

            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{t.textEncoder.byteCount(encoded.bytes.length)}</span>
              {encoded.bytes.length > 0 && (
                <button
                  type="button"
                  onClick={() => onLoadDecimal(BigInt(encoded.bytes[0]))}
                  className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200 font-medium cursor-pointer"
                >
                  <span>{t.textEncoder.sendByteBtn} ({encoded.bytes[0]})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Base64 Reverse Decoder */}
          <div className="glass-panel rounded-xl p-5 space-y-3">
            <label htmlFor="base64-decode-input" className="block text-sm font-bold text-slate-100">
              {t.textEncoder.base64InputLabel}
            </label>
            <div className="flex gap-2">
              <input
                id="base64-decode-input"
                type="text"
                dir="ltr"
                value={b64Input}
                onChange={(e) => {
                  setB64Input(e.target.value);
                  setB64Error(false);
                }}
                placeholder={t.textEncoder.base64Placeholder}
                className="flex-1 min-w-0 rounded-lg px-3 py-2 bg-slate-950/75 border border-slate-700/60 text-slate-100 font-mono text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
              />
              <button
                type="button"
                onClick={handleDecodeB64}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold text-violet-100 bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.textEncoder.decodeBtn}
              </button>
            </div>
            {b64Error && (
              <p className="flex items-center gap-1.5 text-xs text-rose-300">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{t.textEncoder.base64Error}</span>
              </p>
            )}
          </div>
        </div>

        {/* Right: Encoded Outputs */}
        <div className="lg:col-span-7 grid grid-cols-1 gap-3.5">
          {[
            { key: 'bin', label: t.textEncoder.binaryOut, value: encoded.binary, tone: 'text-cyan-300' },
            { key: 'hex', label: t.textEncoder.hexOut, value: encoded.hex, tone: 'text-violet-300' },
            { key: 'dec', label: t.textEncoder.decimalOut, value: encoded.decimal, tone: 'text-emerald-300' },
            { key: 'b64', label: t.textEncoder.base64Out, value: encoded.base64, tone: 'text-amber-200' },
          ].map((out) => (
            <div key={out.key} className="glass-panel rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-300">{out.label}</span>
                <button
                  type="button"
                  disabled={!out.value}
                  onClick={() => handleCopy(out.key, out.label, out.value)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-700/70 bg-slate-800/60 text-slate-300 hover:text-white disabled:opacity-40 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedKey === out.key ? (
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
              <div
                dir="ltr"
                className={`font-mono text-xs sm:text-sm break-all tabular-nums min-h-[38px] rounded-lg px-3 py-2 bg-slate-950/70 border border-slate-800/80 ${out.tone}`}
              >
                {out.value || '—'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
