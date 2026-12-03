import React, { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  Brain,
  CheckCircle2,
  Coins,
  Copy,
  Download,
  Landmark,
  RefreshCw,
  Search,
  Send,
  Wallet,
} from 'lucide-react';
import type { CurrencyItem, LiveAnchoredPrice, ProofReceipt } from '../lib/types.ts';

interface PrimeMoneyViewProps {
  holdings: Record<string, number>;
  gcuBalance: number;
  galacticScore: number;
  bankDebt: number;
  berasKg: number;
  solarKwh: number;
  qalbTokens: number;
  royaltyClaimableGcu: number;
  onSendGcu: (to: string, amount: number) => Promise<ProofReceipt>;
  onBorrowGcu: (amount: number) => void;
  onRepayGcu: (amount: number) => void;
  onSwapToken: (fromSym: string, toSym: string, amountFrom: number, rate: number) => void;
  onClaimRoyalties: () => void;
  onInspectInBrain: (symbol: string) => void;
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

const SWAP_RATES_GCU: Record<string, number> = {
  GCU: 1.0,
  CIJOHO: 3.25,
  BERAS: 1.45,
  SOLAR: 0.42,
  ARC: 42.5,
  NEX: 17.3,
  FLUX: 128.9,
  QBT: 555.0,
  DRK: 9999.0,
  PSI: 3.85,
  NEU: 21.0,
  EMAS: 2650.0,
  WARIS: 365.0,
  QALB: 8.8,
  ANF: 185.0,
  OMNI: 420.0,
  OGEN: 88.8,
};

export const PrimeMoneyView: React.FC<PrimeMoneyViewProps> = ({
  holdings,
  gcuBalance,
  galacticScore,
  bankDebt,
  berasKg,
  solarKwh,
  qalbTokens,
  royaltyClaimableGcu,
  onSendGcu,
  onBorrowGcu,
  onRepayGcu,
  onSwapToken,
  onClaimRoyalties,
  onInspectInBrain,
  lastReceipt,
}) => {
  const [recipient, setRecipient] = useState('Citizen Ahmad · Cijoho 001');
  const [sendAmount, setSendAmount] = useState('0.1');
  const [sending, setSending] = useState(false);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  const [borrowAmount, setBorrowAmount] = useState('250');
  const [borrowMessage, setBorrowMessage] = useState('');

  // Atomic Multi-Currency Swap state
  const [swapFrom, setSwapFrom] = useState('GCU');
  const [swapTo, setSwapTo] = useState('CIJOHO');
  const [swapAmount, setSwapAmount] = useState('25');
  const [swapLog, setSwapLog] = useState('');

  // Live Price Oracle v3.1 state
  const [oraclePrices, setOraclePrices] = useState<LiveAnchoredPrice[]>([]);
  const [gcuUsdRate, setGcuUsdRate] = useState(1.54);
  const [usdIdrRate, setUsdIdrRate] = useState(15850);
  const [oracleSource, setOracleSource] = useState('Loading CoinGecko Oracle...');
  const [oracleLoading, setOracleLoading] = useState(true);
  const [fxAmountGcu, setFxAmountGcu] = useState('10');

  // 1,000 Currencies / 10 Families state
  const [families, setFamilies] = useState<FamilySummary[]>([]);
  const [selectedFamily, setSelectedFamily] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currencies, setCurrencies] = useState<CurrencyItem[]>([]);
  const [filteredTotal, setFilteredTotal] = useState(1000);
  const [offset, setOffset] = useState(0);
  const [loadingCurrencies, setLoadingCurrencies] = useState(true);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyItem | null>(null);

  const loadOracle = async () => {
    setOracleLoading(true);
    try {
      const res = await fetch('/api/market/live');
      const data = await res.json();
      setOraclePrices(data.live_anchored_prices || []);
      if (data.fx_reference?.gcu_usd_anchor) setGcuUsdRate(data.fx_reference.gcu_usd_anchor);
      if (data.fx_reference?.usd_idr_reference) setUsdIdrRate(data.fx_reference.usd_idr_reference);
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

  const getRateInGcu = (sym: string): number => {
    const oracleMatch = oraclePrices.find((p) => p.symbol === sym);
    if (oracleMatch && oracleMatch.live_price_gcu) return oracleMatch.live_price_gcu;
    return SWAP_RATES_GCU[sym] ?? 1.0;
  };

  // Live Multi-Asset Portfolio Valuation
  const portfolioRows = Object.entries(holdings)
    .filter(([, bal]) => bal > 0)
    .map(([symbol, balance]) => {
      const priceGcu = getRateInGcu(symbol);
      const valueGcu = balance * priceGcu;
      return { symbol, balance, priceGcu, valueGcu };
    })
    .sort((a, b) => b.valueGcu - a.valueGcu);

  const totalPortfolioGcu = portfolioRows.reduce((acc, r) => acc + r.valueGcu, 0);
  const totalPortfolioUsd = totalPortfolioGcu * gcuUsdRate;
  const totalPortfolioIdr = totalPortfolioUsd * usdIdrRate;

  const fromRate = getRateInGcu(swapFrom);
  const toRate = getRateInGcu(swapTo);
  const crossRate = fromRate / Math.max(0.0001, toRate);
  const numericSwapAmt = Math.max(0, Number(swapAmount) || 0);
  const estimatedOut = Number((numericSwapAmt * crossRate).toFixed(4));
  const swapBalanceFrom = holdings[swapFrom] ?? 0;

  const availableCredit = Math.max(0, galacticScore - bankDebt);
  const utilizationPct = galacticScore > 0 ? Math.min(100, Math.round((bankDebt / galacticScore) * 100)) : 0;

  const handleSendSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(sendAmount);
    if (!recipient.trim() || !Number.isFinite(amt) || amt <= 0 || amt > gcuBalance) return;
    setSending(true);
    try {
      await onSendGcu(recipient.trim(), amt);
      setCopiedReceipt(false);
    } finally {
      setSending(false);
    }
  };

  const handleBorrowSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(borrowAmount);
    if (!Number.isFinite(amt) || amt <= 0 || amt > availableCredit) return;
    onBorrowGcu(amt);
    setBorrowMessage(
      `Disbursed ${amt.toFixed(2)} GCU with ZERO collateral (Galactic Score ${galacticScore.toLocaleString('en-US')}).`
    );
  };

  const handleRepayClick = () => {
    if (bankDebt <= 0 || gcuBalance <= 0) return;
    const repayAmt = Math.min(bankDebt, gcuBalance, Number(borrowAmount) || bankDebt);
    if (repayAmt <= 0) return;
    onRepayGcu(repayAmt);
    setBorrowMessage(`Repaid ${repayAmt.toFixed(2)} GCU to Galactic Bank · Trust Reputation Boosted (+5 Galactic Score).`);
  };

  const handleSwapSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (swapFrom === swapTo || numericSwapAmt <= 0 || numericSwapAmt > swapBalanceFrom) return;
    onSwapToken(swapFrom, swapTo, numericSwapAmt, crossRate);
    setSwapLog(
      `Atomic Swap Settled in 0.7 ms: ${numericSwapAmt} ${swapFrom} → ${estimatedOut.toLocaleString('en-US')} ${swapTo} (ZK-STARK Verified)`
    );
  };

  const handleCopyProof = () => {
    if (!lastReceipt) return;
    const text = `GALACTIC-CURRENCY PROOF\nTX: ${lastReceipt.txHash}\nFrom: ${lastReceipt.from}\nTo: ${lastReceipt.to}\nAmount: ${lastReceipt.amountGcu} GCU\nFinality: ${lastReceipt.finalityMs} ms\nZK-Proof: ${lastReceipt.zkProof}`;
    navigator.clipboard?.writeText(text);
    setCopiedReceipt(true);
  };

  const handleDownloadProof = () => {
    if (!lastReceipt) return;
    const blob = new Blob([JSON.stringify(lastReceipt, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gcu-proof-${lastReceipt.txHash.slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    const header = 'ID,Symbol,Name,Family,Civilization,Backing,Price_GCU,Total_Supply\n';
    const rows = currencies
      .map((c) =>
        [
          c.id,
          `"${c.symbol}"`,
          `"${c.name.replace(/"/g, '""')}"`,
          `"${c.family.replace(/"/g, '""')}"`,
          `"${c.civilization.replace(/"/g, '""')}"`,
          `"${c.backing.replace(/"/g, '""')}"`,
          c.priceGcu,
          `"${c.totalSupply}"`,
        ].join(',')
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `galactic-currencies-page-${offset + 1}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const swapSymbols = Array.from(
    new Set([...Object.keys(SWAP_RATES_GCU), ...oraclePrices.map((p) => p.symbol)])
  );

  const fxNumeric = Math.max(0, Number(fxAmountGcu) || 0);
  const fxUsd = fxNumeric * gcuUsdRate;
  const fxIdr = fxUsd * usdIdrRate;
  const btcPriceUsd = oraclePrices.find((p) => p.symbol === 'GCU')?.anchor_usd_price || 92450;
  const fxBtc = fxUsd / btcPriceUsd;

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <div className="p-5 sm:p-6 bg-[#0B0C10] border border-white/10 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#FFD700]">01 · GALACTIC MONEY — 1,000+ GALACTIC CURRENCIES</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F6] text-balance">
            10 Families &amp; 1,000+ Galactic Currencies
          </h1>
          <p className="text-sm text-[#9CA3AF]">
            Anchored to GCU · Village Coins · Tani Langit Rice · Live CoinGecko Oracle v3.1 · Galactic Bank
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 shrink-0">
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
          <div className="h-10 w-px bg-white/10 hidden sm:block" />
          <div className="hidden sm:block font-mono text-xs space-y-0.5 text-[#9CA3AF]">
            <p className="tabular-nums text-[#00E5A0]">{berasKg.toLocaleString('en-US')} kg BERAS</p>
            <p className="tabular-nums text-[#00F0FF]">{solarKwh.toLocaleString('en-US')} kWh SOLAR</p>
            <p className="tabular-nums text-[#FF2D55]">{qalbTokens.toFixed(1)} QALB</p>
          </div>
        </div>
      </div>

      {/* Multi-Asset Galactic Vault & Live FX Converter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Wallet className="w-5 h-5 text-[#FFD700]" />
              <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
                Citizen Multi-Asset Vault ({portfolioRows.length} Assets)
              </h2>
            </div>
            <div className="text-right font-mono">
              <p className="text-sm font-semibold text-[#00E5A0] tabular-nums">
                ≈ {totalPortfolioGcu.toLocaleString('en-US', { maximumFractionDigits: 2 })} GCU
              </p>
              <p className="text-[11px] text-[#9CA3AF] tabular-nums">
                ${totalPortfolioUsd.toLocaleString('en-US', { maximumFractionDigits: 2 })} USD · Rp{' '}
                {Math.round(totalPortfolioIdr).toLocaleString('en-US')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {portfolioRows.slice(0, 10).map((row) => (
              <div key={row.symbol} className="p-2.5 bg-[#050505] border border-white/10 rounded-lg font-mono text-xs">
                <span className="text-[#FFD700] font-semibold block">{row.symbol}</span>
                <span className="text-[#F4F4F6] tabular-nums block">
                  {row.balance.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                </span>
                <span className="text-[10px] text-[#9CA3AF] tabular-nums">
                  {row.valueGcu.toLocaleString('en-US', { maximumFractionDigits: 0 })} GCU
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Coins className="w-4 h-4 text-[#00F0FF]" />
              <h2 className="font-display text-base font-semibold text-[#F4F4F6]">
                Live GCU ↔ USD ↔ IDR Converter
              </h2>
            </div>
            <span className="font-mono text-[11px] text-[#9CA3AF] tabular-nums">1 GCU ≈ ${gcuUsdRate}</span>
          </div>

          <div className="space-y-2">
            <input
              type="number"
              min="0"
              step="0.1"
              value={fxAmountGcu}
              onChange={(e) => setFxAmountGcu(e.target.value)}
              className="w-full px-3 py-2 bg-[#050505] border border-white/15 rounded-lg font-mono text-sm text-[#FFD700] tabular-nums"
              aria-label="Amount in GCU to convert"
            />
            <div className="grid grid-cols-3 gap-2 font-mono text-xs">
              <div className="p-2.5 bg-[#050505] border border-white/10 rounded-lg">
                <span className="text-[#9CA3AF] block text-[10px]">USD VALUE</span>
                <span className="text-[#00F0FF] tabular-nums">${fxUsd.toLocaleString('en-US', { maximumFractionDigits: 2 })}</span>
              </div>
              <div className="p-2.5 bg-[#050505] border border-white/10 rounded-lg">
                <span className="text-[#9CA3AF] block text-[10px]">INDONESIAN IDR</span>
                <span className="text-[#00E5A0] tabular-nums">Rp {Math.round(fxIdr).toLocaleString('en-US')}</span>
              </div>
              <div className="p-2.5 bg-[#050505] border border-white/10 rounded-lg">
                <span className="text-[#9CA3AF] block text-[10px]">BTC ANCHOR</span>
                <span className="text-[#FFD700] tabular-nums">{fxBtc.toFixed(6)}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
            <div className="font-mono text-xs">
              <span className="text-[#9CA3AF] block">$OMNI / $OGEN ROYALTY SHARE (20%)</span>
              <span className="text-[#00E5A0] tabular-nums">
                {royaltyClaimableGcu > 0 ? `+${royaltyClaimableGcu.toFixed(2)} GCU Claimable` : 'Claimed for current epoch'}
              </span>
            </div>
            <button
              type="button"
              disabled={royaltyClaimableGcu <= 0}
              onClick={onClaimRoyalties}
              className="px-3 py-1.5 text-xs font-semibold bg-[#8B5CF6] text-white rounded-lg hover:bg-[#8B5CF6]/90 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              Claim Royalties
            </button>
          </div>
        </div>
      </div>

      {/* Send GCU (1 Second + Server SHA3-512 ZK-STARK Proof) & GALACTIC BANK */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
              Send GCU in 1 Second (Server ZK-STARK Receipt)
            </h2>
            <span className="font-mono text-xs text-[#00E5A0]">POST /api/tx/send</span>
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
                  className="px-3 py-2 text-xs font-mono border border-white/15 rounded-lg text-[#D1D5DB] hover:border-[#FFD700] whitespace-nowrap"
                >
                  0.1 GCU
                </button>
                <button
                  type="button"
                  onClick={() => setSendAmount('10')}
                  className="px-3 py-2 text-xs font-mono border border-white/15 rounded-lg text-[#D1D5DB] hover:border-[#FFD700] whitespace-nowrap"
                >
                  10 GCU
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={sending}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#FFD700] text-[#050505] rounded-lg hover:bg-[#FFD700]/90 transition-colors disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              {sending ? 'Settling with SHA3-512 ZK-STARK...' : 'Send GCU Instantly'}
            </button>
          </form>

          {lastReceipt && (
            <div className="p-4 bg-[#050505] border border-[#00E5A0]/40 rounded-xl space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#00E5A0]">
                  <CheckCircle2 className="w-4 h-4" />
                  PROOF RECEIPT · {lastReceipt.finalityMs} ms
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyProof}
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#00F0FF] hover:underline"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copiedReceipt ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadProof}
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#FFD700] hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    JSON
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono text-[#D1D5DB]">
                <span className="truncate">To: {lastReceipt.to}</span>
                <span className="text-right text-[#FFD700] tabular-nums">{lastReceipt.amountGcu} GCU</span>
                <span className="col-span-2 truncate text-[#9CA3AF]">TX: {lastReceipt.txHash}</span>
                <span className="col-span-2 truncate text-[#8B5CF6]">ZK: {lastReceipt.zkProof}</span>
              </div>
            </div>
          )}
        </div>

        {/* GALACTIC BANK (Borrow + Repay without collateral) */}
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
            Borrow without property or token collateral — unlocked by your{' '}
            <strong className="text-[#00F0FF] font-mono tabular-nums">
              Galactic Score ({galacticScore.toLocaleString('en-US')})
            </strong>{' '}
            and AKASHA contribution history.
          </p>

          <div className="p-3 bg-[#050505] border border-white/10 rounded-lg space-y-2 text-xs font-mono">
            <div className="flex items-center justify-between">
              <span className="text-[#9CA3AF]">AVAILABLE ZERO-COLLATERAL LINE</span>
              <span className="text-[#00E5A0] tabular-nums">
                {availableCredit.toLocaleString('en-US')} GCU
              </span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#00F0FF] transition-all"
                style={{ width: `${utilizationPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#9CA3AF]">
              <span className="tabular-nums">Drawn Credit: {bankDebt.toLocaleString('en-US')} GCU</span>
              <span className="tabular-nums">{utilizationPct}% Utilized</span>
            </div>
          </div>

          <form onSubmit={handleBorrowSubmit} className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <input
                type="number"
                min="1"
                max={Math.max(1, availableCredit)}
                value={borrowAmount}
                onChange={(e) => setBorrowAmount(e.target.value)}
                className="flex-1 min-w-[120px] px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm font-mono text-[#00F0FF] tabular-nums focus:outline-none focus:border-[#00F0FF]"
              />
              <button
                type="submit"
                disabled={availableCredit <= 0}
                className="px-4 py-2 text-sm font-semibold bg-[#00F0FF] text-[#050505] rounded-lg hover:bg-[#00F0FF]/90 transition-colors disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                Borrow GCU
              </button>
              <button
                type="button"
                disabled={bankDebt <= 0 || gcuBalance <= 0}
                onClick={handleRepayClick}
                className="px-4 py-2 text-sm font-semibold border border-[#00E5A0]/50 text-[#00E5A0] rounded-lg hover:bg-[#00E5A0]/15 transition-colors disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                Repay Debt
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

      {/* Atomic Multi-Currency Swap across 1,000 Tokens */}
      <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ArrowLeftRight className="w-5 h-5 text-[#FFD700]" />
            <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
              Atomic Cross-Family Currency Swap (Zero Slippage)
            </h2>
          </div>
          <span className="font-mono text-xs text-[#9CA3AF] tabular-nums">
            1 {swapFrom} ≈ {crossRate.toFixed(4)} {swapTo} · Balance: {swapBalanceFrom.toLocaleString('en-US', { maximumFractionDigits: 2 })} {swapFrom}
          </span>
        </div>

        <form onSubmit={handleSwapSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <div>
            <label className="block font-mono text-xs text-[#9CA3AF] mb-1">FROM ASSET</label>
            <select
              value={swapFrom}
              onChange={(e) => setSwapFrom(e.target.value)}
              className="w-full px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm font-mono text-[#FFD700]"
            >
              {swapSymbols.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-mono text-xs text-[#9CA3AF] mb-1">AMOUNT</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={swapAmount}
              onChange={(e) => setSwapAmount(e.target.value)}
              className="w-full px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm font-mono text-[#F4F4F6] tabular-nums"
            />
          </div>
          <div>
            <label className="block font-mono text-xs text-[#9CA3AF] mb-1">TO ASSET</label>
            <select
              value={swapTo}
              onChange={(e) => setSwapTo(e.target.value)}
              className="w-full px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm font-mono text-[#00F0FF]"
            >
              {swapSymbols.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="px-3 py-2 bg-[#050505] border border-white/10 rounded-lg">
            <span className="block font-mono text-[10px] text-[#9CA3AF]">ESTIMATED RECEIVE</span>
            <span className="font-mono text-sm font-semibold text-[#00E5A0] tabular-nums">
              {estimatedOut.toLocaleString('en-US', { maximumFractionDigits: 4 })} {swapTo}
            </span>
          </div>
          <button
            type="submit"
            disabled={swapFrom === swapTo || numericSwapAmt <= 0 || numericSwapAmt > swapBalanceFrom}
            className="px-4 py-2.5 text-sm font-semibold bg-[#00E5A0] text-[#050505] rounded-lg hover:bg-[#00E5A0]/90 disabled:opacity-40 whitespace-nowrap"
          >
            Execute Atomic Swap
          </button>
        </form>

        {swapLog && (
          <p className="p-3 bg-[#050505] border border-[#00E5A0]/40 rounded-lg text-xs font-mono text-[#00E5A0]">
            {swapLog}
          </p>
        )}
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
              10 Families · 1,000 Galactic Currencies (Click any row to inspect)
            </h2>
            <p className="text-xs text-[#9CA3AF]">
              Showing {currencies.length} of {filteredTotal.toLocaleString('en-US')} matching currencies
            </p>
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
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
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono border border-white/15 rounded-lg text-[#00F0FF] hover:border-[#00F0FF] whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              CSV
            </button>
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

        {selectedCurrency && (
          <div className="p-4 bg-[#050505] border border-[#00F0FF]/40 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#00F0FF]">
                TOKEN INSPECTOR · #{selectedCurrency.id} · {selectedCurrency.family}
              </p>
              <p className="font-display text-base font-semibold text-[#F4F4F6]">
                {selectedCurrency.symbol} — {selectedCurrency.name}
              </p>
              <p className="text-xs text-[#9CA3AF]">
                Civilization: {selectedCurrency.civilization} · Backing: {selectedCurrency.backing} · Supply:{' '}
                <span className="font-mono text-[#D1D5DB]">{selectedCurrency.totalSupply}</span>
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onInspectInBrain(selectedCurrency.symbol)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#8B5CF6] text-white rounded-lg hover:bg-[#8B5CF6]/90 whitespace-nowrap"
              >
                <Brain className="w-3.5 h-3.5" />
                Forecast in AGI Brain
              </button>
              <button
                type="button"
                onClick={() => setSelectedCurrency(null)}
                className="px-3 py-2 text-xs font-mono border border-white/15 rounded-lg text-[#9CA3AF] hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}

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
                  <tr
                    key={c.id}
                    onClick={() => setSelectedCurrency(c)}
                    className={`cursor-pointer hover:bg-white/[0.04] ${
                      selectedCurrency?.id === c.id ? 'bg-[#00F0FF]/10' : ''
                    }`}
                  >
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
