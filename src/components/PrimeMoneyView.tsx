import React, { useEffect, useState } from 'react';
import { CheckCircle2, Copy, Landmark, RefreshCw, Search, Send } from 'lucide-react';
import type { CurrencyItem, LiveAnchoredPrice, ProofReceipt } from '../lib/types.ts';

interface PrimeMoneyViewProps {
  gcuBalance: number;
  galacticScore: number;
  onSendGcu: (to: string, amount: number) => ProofReceipt;
  onBorrowGcu: (amount: number) => void;
  lastReceipt: ProofReceipt | null;
}

interface FamilySummary {
  id: number;
  key: string;
  name: string;
  description: string;
  count: number;
}

const TOKENOMICS = [
  {
    token: 'GCU',
    supply: '1 Quadrillion',
    utility: 'Universal medium of exchange across 1,000 Galactic Currencies',
  },
  {
    token: '$ANF',
    supply: '100 Million',
    utility: 'AetherNova Forge utility (burn-on-use)',
  },
  {
    token: '$OMNI',
    supply: 'Elastic',
    utility: 'OmniGenesis governance across all civilizations',
  },
  {
    token: '$OGEN',
    supply: 'Elastic',
    utility: 'OmniGenesis ecosystem reserve & builder grants',
  },
];

export const PrimeMoneyView: React.FC<PrimeMoneyViewProps> = ({
  gcuBalance,
  galacticScore,
  onSendGcu,
  onBorrowGcu,
  lastReceipt,
}) => {
  const [recipient, setRecipient] = useState('Citizen Ahmad · Cijoho 001');
  const [sendAmount, setSendAmount] = useState('0.1');
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  const [borrowAmount, setBorrowAmount] = useState('250');
  const [borrowMessage, setBorrowMessage] = useState('');

  // Live Price Oracle v3.1 state
  const [oraclePrices, setOraclePrices] = useState<LiveAnchoredPrice[]>([]);
  const [oracleSource, setOracleSource] = useState('Loading CoinGecko Oracle...');
  const [oracleLoading, setOracleLoading] = useState(true);

  // 1,000 Currencies / 10 Families state
  const [families, setFamilies] = useState<FamilySummary[]>([]);
  const [selectedFamily, setSelectedFamily] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currencies, setCurrencies] = useState<CurrencyItem[]>([]);
  const [filteredTotal, setFilteredTotal] = useState(1000);
  const [offset, setOffset] = useState(0);
  const [loadingCurrencies, setLoadingCurrencies] = useState(true);

  const loadOracle = async () => {
    setOracleLoading(true);
    try {
      const res = await fetch('/api/market/live');
      const data = await res.json();
      setOraclePrices(data.live_anchored_prices || []);
      setOracleSource(data.source || 'CoinGecko public API');
    } catch {
      setOracleSource('Oracle offline — retry');
    } finally {
      setOracleLoading(false);
    }
  };

  const loadCurrencies = async (fam: string, q: string, nextOffset: number) => {
    setLoadingCurrencies(true);
    try {
      const params = new URLSearchParams({
        family: fam,
        q,
        limit: '25',
        offset: String(nextOffset),
      });
      const res = await fetch(`/api/currencies?${params.toString()}`);
      const data = await res.json();
      setFamilies(data.families || []);
      setCurrencies(data.currencies || []);
      setFilteredTotal(data.filtered_total ?? 1000);
    } finally {
      setLoadingCurrencies(false);
    }
  };

  useEffect(() => {
    loadOracle();
  }, []);

  useEffect(() => {
    loadCurrencies(selectedFamily, searchQuery, offset);
  }, [selectedFamily, searchQuery, offset]);

  const handleSendSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(sendAmount);
    if (!recipient.trim() || !Number.isFinite(amt) || amt <= 0 || amt > gcuBalance) return;
    onSendGcu(recipient.trim(), amt);
    setCopiedReceipt(false);
  };

  const handleBorrowSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(borrowAmount);
    const maxCredit = galacticScore;
    if (!Number.isFinite(amt) || amt <= 0 || amt > maxCredit) return;
    onBorrowGcu(amt);
    setBorrowMessage(
      `Disbursed ${amt.toFixed(2)} GCU with ZERO collateral (verified by Galactic Score ${galacticScore.toLocaleString('en-US')}).`
    );
  };

  const handleCopyProof = () => {
    if (!lastReceipt) return;
    const text = `GALACTIC-CURRENCY PROOF\nTX: ${lastReceipt.txHash}\nFrom: ${lastReceipt.from}\nTo: ${lastReceipt.to}\nAmount: ${lastReceipt.amountGcu} GCU\nFinality: ${lastReceipt.finalityMs} ms\nZK-Proof: ${lastReceipt.zkProof}`;
    navigator.clipboard?.writeText(text);
    setCopiedReceipt(true);
  };

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <div className="p-5 sm:p-6 bg-[#0B0C10] border border-white/10 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#FFD700]">01 · GALACTIC MONEY — 1,000+ GALACTIC CURRENCIES</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F6]">
            10 Families &amp; 1,000+ Galactic Currencies
          </h1>
          <p className="text-sm text-[#9CA3AF]">
            Anchored to GCU · Village Coins · Tani Langit Rice · Live CoinGecko Oracle v3.1 · Galactic Bank
          </p>
        </div>
        <div className="flex items-center gap-6 shrink-0">
          <div>
            <p className="font-mono text-xs text-[#9CA3AF]">YOUR GCU</p>
            <p className="font-mono text-2xl font-semibold text-[#FFD700] tabular-nums">
              {gcuBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="h-10 w-px bg-white/10" />
          <div>
            <p className="font-mono text-xs text-[#9CA3AF]">GALACTIC SCORE</p>
            <p className="font-mono text-2xl font-semibold text-[#00F0FF] tabular-nums">
              {galacticScore.toLocaleString('en-US')}
            </p>
          </div>
        </div>
      </div>

      {/* Send GCU (1 Second + Proof Receipt) & GALACTIC BANK (Zero Collateral) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
              Send GCU in 1 Second (With Proof Receipt)
            </h2>
            <span className="font-mono text-xs text-[#00E5A0]">VoidTime &lt; 1s</span>
          </div>

          <form onSubmit={handleSendSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-mono text-[#9CA3AF] mb-1">RECIPIENT CITIZEN / NODE</label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm text-[#F4F4F6] focus:outline-none focus:border-[#FFD700]"
                placeholder="e.g. Citizen Ahmad · Cijoho 001"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono text-[#9CA3AF] mb-1">AMOUNT (GCU)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  max={gcuBalance}
                  value={sendAmount}
                  onChange={(e) => setSendAmount(e.target.value)}
                  className="w-full px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm font-mono text-[#FFD700] tabular-nums focus:outline-none focus:border-[#FFD700]"
                />
              </div>
              <div className="flex items-end gap-2">
                <button
                  type="button"
                  onClick={() => setSendAmount('0.1')}
                  className="px-3 py-2 text-xs font-mono border border-white/15 rounded-lg text-[#D1D5DB] hover:border-[#FFD700]"
                >
                  0.1 GCU
                </button>
                <button
                  type="button"
                  onClick={() => setSendAmount('10')}
                  className="px-3 py-2 text-xs font-mono border border-white/15 rounded-lg text-[#D1D5DB] hover:border-[#FFD700]"
                >
                  10 GCU
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#FFD700] text-[#050505] rounded-lg hover:bg-[#FFD700]/90 transition-colors"
            >
              <Send className="w-4 h-4" />
              Send GCU Instantly (Simulation)
            </button>
          </form>

          {lastReceipt && (
            <div className="p-4 bg-[#050505] border border-[#00E5A0]/40 rounded-xl space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#00E5A0]">
                  <CheckCircle2 className="w-4 h-4" />
                  PROOF RECEIPT · VERIFIED IN {lastReceipt.finalityMs} ms
                </span>
                <button
                  type="button"
                  onClick={handleCopyProof}
                  className="inline-flex items-center gap-1 text-xs font-mono text-[#00F0FF] hover:underline"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copiedReceipt ? 'Copied' : 'Copy Proof'}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono text-[#D1D5DB]">
                <span>To: {lastReceipt.to}</span>
                <span className="text-right text-[#FFD700] tabular-nums">{lastReceipt.amountGcu} GCU</span>
                <span className="col-span-2 truncate text-[#9CA3AF]">TX: {lastReceipt.txHash}</span>
                <span className="col-span-2 truncate text-[#8B5CF6]">ZK: {lastReceipt.zkProof}</span>
              </div>
            </div>
          )}
        </div>

        {/* GALACTIC BANK (Borrow without collateral) */}
        <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Landmark className="w-5 h-5 text-[#00F0FF]" />
              <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
                Galactic Bank — Zero-Collateral Credit
              </h2>
            </div>
            <span className="font-mono text-xs text-[#00F0FF]">Trust-Based</span>
          </div>

          <p className="text-sm text-[#D1D5DB]">
            Borrow without property or token collateral — credit limit is unlocked by your{' '}
            <strong className="text-[#00F0FF] font-mono tabular-nums">
              Galactic Score ({galacticScore.toLocaleString('en-US')})
            </strong>{' '}
            and AKASHA contribution reputation.
          </p>

          <form onSubmit={handleBorrowSubmit} className="space-y-3">
            <div className="p-3 bg-[#050505] border border-white/10 rounded-lg flex items-center justify-between text-xs font-mono">
              <span className="text-[#9CA3AF]">AVAILABLE ZERO-COLLATERAL LINE</span>
              <span className="text-[#00E5A0] tabular-nums">
                {galacticScore.toLocaleString('en-US')} GCU (0% Collateral)
              </span>
            </div>

            <div className="flex gap-3">
              <input
                type="number"
                min="1"
                max={galacticScore}
                value={borrowAmount}
                onChange={(e) => setBorrowAmount(e.target.value)}
                className="flex-1 px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm font-mono text-[#00F0FF] tabular-nums focus:outline-none focus:border-[#00F0FF]"
              />
              <button
                type="submit"
                className="px-4 py-2 text-sm font-semibold bg-[#00F0FF] text-[#050505] rounded-lg hover:bg-[#00F0FF]/90 transition-colors whitespace-nowrap shrink-0"
              >
                Borrow GCU
              </button>
            </div>
          </form>

          {borrowMessage && (
            <p className="p-3 bg-[#050505] border border-[#00F0FF]/40 rounded-lg text-xs font-mono text-[#00F0FF]">
              {borrowMessage}
            </p>
          )}
        </div>
      </div>

      {/* Live Price Oracle v3.1 (CoinGecko Public API — 8 Anchored Pairs) */}
      <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
              Live Price Oracle v3.1 (GET /api/market/live)
            </h2>
            <p className="text-xs text-[#9CA3AF]">
              Source: {oracleSource} · 5-minute server-side cache · Zero API key required
            </p>
          </div>
          <button
            type="button"
            onClick={loadOracle}
            disabled={oracleLoading}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-mono border border-white/15 rounded-lg text-[#D1D5DB] hover:border-[#00F0FF] transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${oracleLoading ? 'animate-spin' : ''}`} />
            Refresh Oracle
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs font-mono text-[#9CA3AF]">
                <th className="py-2.5 pr-4">TOKEN</th>
                <th className="py-2.5 pr-4">ANCHOR BASIS</th>
                <th className="py-2.5 pr-4 text-right">ANCHOR USD</th>
                <th className="py-2.5 pr-4 text-right">LIVE GCU PRICE</th>
                <th className="py-2.5 text-right">24H %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono text-xs sm:text-sm">
              {oraclePrices.map((p) => {
                const change = p.change_24h_pct ?? 0;
                return (
                  <tr key={p.symbol} className="hover:bg-white/[0.02]">
                    <td className="py-3 pr-4 font-semibold text-[#FFD700]">{p.symbol}</td>
                    <td className="py-3 pr-4 text-[#D1D5DB] font-sans">
                      {p.anchor_coin || p.anchor_symbol}
                      {p.note && (
                        <span className="block text-[11px] text-[#9CA3AF]">{p.note}</span>
                      )}
                    </td>
                    <td className="py-3 pr-4 text-right tabular-nums text-[#F4F4F6]">
                      {p.anchor_usd_price !== null
                        ? `$${p.anchor_usd_price.toLocaleString('en-US', { maximumFractionDigits: 4 })}`
                        : '—'}
                    </td>
                    <td className="py-3 pr-4 text-right tabular-nums text-[#00F0FF]">
                      {p.live_price_gcu !== null ? `${p.live_price_gcu} GCU` : '—'}
                    </td>
                    <td
                      className={`py-3 text-right tabular-nums ${
                        change >= 0 ? 'text-[#00E5A0]' : 'text-[#FF2D55]'
                      }`}
                    >
                      {p.change_24h_pct !== null ? `${change >= 0 ? '+' : ''}${change.toFixed(2)}%` : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 10 Families & 1,000 Currencies Explorer */}
      <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
              10 Families · 1,000 Galactic Currencies (GET /api/currencies)
            </h2>
            <p className="text-xs text-[#9CA3AF]">
              Showing {currencies.length} of {filteredTotal.toLocaleString('en-US')} matching currencies
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setOffset(0);
                setSearchQuery(e.target.value);
              }}
              placeholder="Search Cijoho, Beras, GCU, ARC..."
              className="w-full pl-9 pr-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm text-[#F4F4F6] focus:outline-none focus:border-[#00F0FF]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setOffset(0);
              setSelectedFamily('all');
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
              selectedFamily === 'all'
                ? 'bg-[#FFD700]/15 border-[#FFD700] text-[#FFD700]'
                : 'bg-[#050505] border-white/10 text-[#D1D5DB] hover:border-white/25'
            }`}
          >
            All 10 Families (1,000)
          </button>
          {families.map((fam) => (
            <button
              key={fam.id}
              type="button"
              onClick={() => {
                setOffset(0);
                setSelectedFamily(String(fam.id));
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                selectedFamily === String(fam.id)
                  ? 'bg-[#00F0FF]/15 border-[#00F0FF] text-[#00F0FF]'
                  : 'bg-[#050505] border-white/10 text-[#D1D5DB] hover:border-white/25'
              }`}
            >
              {fam.id}. {fam.name}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs font-mono text-[#9CA3AF]">
                <th className="py-2 pr-3">#</th>
                <th className="py-2 pr-3">SYMBOL</th>
                <th className="py-2 pr-3">NAME</th>
                <th className="py-2 pr-3">FAMILY</th>
                <th className="py-2 pr-3">CIVILIZATION</th>
                <th className="py-2 pr-3">BACKING</th>
                <th className="py-2 text-right">PRICE (GCU)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
              {loadingCurrencies ? (
                <tr>
                  <td colSpan={7} className="py-6 text-center font-mono text-[#9CA3AF]">
                    Loading Galactic Registry...
                  </td>
                </tr>
              ) : currencies.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-[#9CA3AF]">
                    No currencies matched your filter.
                  </td>
                </tr>
              ) : (
                currencies.map((c) => (
                  <tr key={c.id} className="hover:bg-white/[0.02]">
                    <td className="py-2.5 pr-3 font-mono text-[#9CA3AF] tabular-nums">{c.id}</td>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-[#FFD700]">{c.symbol}</td>
                    <td className="py-2.5 pr-3 text-[#F4F4F6]">{c.name}</td>
                    <td className="py-2.5 pr-3 text-[#00F0FF]">{c.family}</td>
                    <td className="py-2.5 pr-3 text-[#D1D5DB]">{c.civilization}</td>
                    <td className="py-2.5 pr-3 text-[#9CA3AF]">{c.backing}</td>
                    <td className="py-2.5 text-right font-mono tabular-nums text-[#00E5A0]">
                      {c.priceGcu.toLocaleString('en-US', { maximumFractionDigits: 4 })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={offset === 0}
            onClick={() => setOffset(Math.max(0, offset - 25))}
            className="px-3 py-1.5 text-xs font-mono border border-white/15 rounded-lg text-[#D1D5DB] disabled:opacity-40"
          >
            ← Previous 25
          </button>
          <span className="font-mono text-xs text-[#9CA3AF] tabular-nums">
            Offset {offset + 1}–{Math.min(offset + 25, filteredTotal)} of {filteredTotal}
          </span>
          <button
            type="button"
            disabled={offset + 25 >= filteredTotal}
            onClick={() => setOffset(offset + 25)}
            className="px-3 py-1.5 text-xs font-mono border border-white/15 rounded-lg text-[#D1D5DB] disabled:opacity-40"
          >
            Next 25 →
          </button>
        </div>
      </div>

      {/* Exact Tokenomics Table */}
      <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
            Galactic-Currency Tokenomics
          </h2>
          <span className="font-mono text-xs text-[#FFD700]">
            Revenue Share: 20% of innovation royalties → $OMNI / $OGEN holders
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs font-mono text-[#9CA3AF]">
                <th className="py-2 pr-4">TOKEN</th>
                <th className="py-2 pr-4">SUPPLY</th>
                <th className="py-2">UTILITY</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {TOKENOMICS.map((row) => (
                <tr key={row.token}>
                  <td className="py-3 pr-4 font-mono font-semibold text-[#FFD700]">{row.token}</td>
                  <td className="py-3 pr-4 font-mono text-[#00F0FF] tabular-nums">{row.supply}</td>
                  <td className="py-3 text-[#D1D5DB]">{row.utility}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
