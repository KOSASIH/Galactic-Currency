import React, { useEffect, useState } from 'react';
import { ArrowRight, Coins, Globe, Search, Send, Sparkles, X } from 'lucide-react';
import type { CurrencyItem, Language, LayerId } from '../lib/types.ts';
import type { TranslationBundle } from '../lib/i18n.ts';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  t: TranslationBundle;
  onSelectLayer: (layer: LayerId) => void;
  onSelectLang: (lang: Language) => void;
  onOpenSendGcu: () => void;
  onReplayGenesis: () => void;
}

const LAYER_ORDER: LayerId[] = ['command', 'money', 'brain', 'world', 'heart', 'law', 'soul', 'network'];

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  t,
  onSelectLayer,
  onSelectLang,
  onOpenSendGcu,
  onReplayGenesis,
}) => {
  const [query, setQuery] = useState('');
  const [currencyHits, setCurrencyHits] = useState<CurrencyItem[]>([]);

  useEffect(() => {
    if (!open) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setCurrencyHits([]);
      return;
    }
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/currencies?q=${encodeURIComponent(trimmed)}&limit=6`);
        const data = await res.json();
        setCurrencyHits(data.currencies || []);
      } catch {
        setCurrencyHits([]);
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [query, open]);

  if (!open) return null;

  const qLower = query.trim().toLowerCase();
  const matchedLayers = LAYER_ORDER.filter((id) => {
    if (!qLower) return true;
    const info = t.layers[id];
    return (
      info.title.toLowerCase().includes(qLower) ||
      info.subtitle.toLowerCase().includes(qLower) ||
      id.includes(qLower)
    );
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Global Command Palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#0B0C10] border border-[#00F0FF]/40 rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
          <Search className="w-4 h-4 text-[#00F0FF] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to layer, search 1,000 currencies (GCU, BERAS, CIJOHO, WARIS)..."
            className="flex-1 bg-transparent text-sm text-[#F4F4F6] placeholder-[#9CA3AF] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close palette"
            className="p-1 text-[#9CA3AF] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-3 space-y-4">
          {/* Quick Actions */}
          {!qLower && (
            <div className="space-y-1.5">
              <p className="px-2 font-mono text-[11px] text-[#9CA3AF]">QUICK ACTIONS</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSendGcu();
                  }}
                  className="flex items-center gap-2 px-3 py-2 text-left text-xs bg-[#050505] border border-white/10 hover:border-[#FFD700]/50 rounded-lg text-[#FFD700]"
                >
                  <Send className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.sendGcuBtn} (0.1 GCU · 1s)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onReplayGenesis();
                  }}
                  className="flex items-center gap-2 px-3 py-2 text-left text-xs bg-[#050505] border border-white/10 hover:border-[#00F0FF]/50 rounded-lg text-[#00F0FF]"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.replayGenesisBtn}</span>
                </button>
              </div>
            </div>
          )}

          {/* Currency Registry Matches */}
          {currencyHits.length > 0 && (
            <div className="space-y-1.5">
              <p className="px-2 font-mono text-[11px] text-[#FFD700]">1,000 GALACTIC CURRENCIES MATCHES</p>
              <div className="space-y-1">
                {currencyHits.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      onSelectLayer('money');
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left bg-[#050505] border border-white/10 hover:border-[#FFD700]/40 rounded-lg text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Coins className="w-3.5 h-3.5 text-[#FFD700] shrink-0" />
                      <span className="font-mono font-semibold text-[#FFD700]">{c.symbol}</span>
                      <span className="text-[#F4F4F6] truncate">{c.name}</span>
                      <span className="text-[#9CA3AF] truncate hidden sm:inline">· {c.family}</span>
                    </div>
                    <span className="font-mono text-[#00E5A0] tabular-nums shrink-0">{c.priceGcu} GCU</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Layer Navigation */}
          <div className="space-y-1.5">
            <p className="px-2 font-mono text-[11px] text-[#9CA3AF]">GALACTIC LAYERS (00–07)</p>
            <div className="space-y-1">
              {matchedLayers.map((id) => {
                const info = t.layers[id];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      onSelectLayer(id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2 text-left bg-[#050505] border border-white/10 hover:border-[#00F0FF]/40 rounded-lg text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-display font-semibold text-[#F4F4F6] block truncate">
                        {info.num}. {info.title}
                      </span>
                      <span className="text-[#9CA3AF] text-[11px] block truncate">{info.subtitle}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language Quick Switch */}
          {!qLower && (
            <div className="pt-2 border-t border-white/10 flex items-center justify-between px-2 text-xs">
              <span className="inline-flex items-center gap-1.5 text-[#9CA3AF] font-mono">
                <Globe className="w-3.5 h-3.5" /> Language:
              </span>
              <div className="flex items-center gap-1">
                {(['EN', 'ID', 'SU'] as Language[]).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => {
                      onSelectLang(l);
                      onClose();
                    }}
                    className="px-2.5 py-1 font-mono bg-[#050505] border border-white/15 rounded text-[#00F0FF] hover:border-[#00F0FF]"
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
