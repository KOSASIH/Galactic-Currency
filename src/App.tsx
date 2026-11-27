import React, { useEffect, useState } from 'react';
import {
  Brain,
  CheckCircle2,
  Coins,
  Globe,
  Heart,
  Home,
  Menu,
  Network,
  Scale,
  Send,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { CommandCenter } from './components/CommandCenter.tsx';
import { GenesisIntro } from './components/GenesisIntro.tsx';
import { Logo } from './components/Logo.tsx';
import { PrimeBrainView } from './components/PrimeBrainView.tsx';
import { PrimeHeartView } from './components/PrimeHeartView.tsx';
import { PrimeLawView } from './components/PrimeLawView.tsx';
import { PrimeMoneyView } from './components/PrimeMoneyView.tsx';
import { PrimeNetworkView } from './components/PrimeNetworkView.tsx';
import { PrimeSoulView } from './components/PrimeSoulView.tsx';
import { PrimeWorldView } from './components/PrimeWorldView.tsx';
import { TRANSLATIONS } from './lib/i18n.ts';
import type {
  ChronicleEvent,
  CurhatEntry,
  HarmonyAxes,
  Language,
  LayerId,
  ProofReceipt,
  Role,
  WarisLock,
} from './lib/types.ts';

const DEFAULT_HARMONY: HarmonyAxes = {
  economy: 96,
  brain: 98,
  ecology: 94,
  heart: 88,
  law: 97,
  soul: 93,
  network: 93,
};

const ROLES: Role[] = ['Galactic Citizen', 'Founder', 'Builder', 'Guardian'];
const LANGS: Language[] = ['EN', 'ID', 'SU'];

export function App() {
  const [lang, setLang] = useState<Language>('EN');
  const [role, setRole] = useState<Role>('Founder');
  const [activeLayer, setActiveLayer] = useState<LayerId>('command');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [genesisOpen, setGenesisOpen] = useState(false);

  // Live Interactive Civilization State
  const [gcuBalance, setGcuBalance] = useState<number>(10158.3);
  const [galacticScore, setGalacticScore] = useState<number>(9856);
  const [heartScore, setHeartScore] = useState<number>(85);
  const [familySafe, setFamilySafe] = useState<boolean>(true);
  const [citizensOnline, setCitizensOnline] = useState<number>(100003160);
  const [harmonyAxes, setHarmonyAxes] = useState<HarmonyAxes>(DEFAULT_HARMONY);

  const [lastReceipt, setLastReceipt] = useState<ProofReceipt | null>(null);
  const [sendModalOpen, setSendModalOpen] = useState(false);
  const [quickRecipient, setQuickRecipient] = useState('Citizen Ahmad · Cijoho 001');
  const [quickAmount, setQuickAmount] = useState('0.1');

  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [pubTitle, setPubTitle] = useState('');
  const [pubDetail, setPubDetail] = useState('');

  const [chronicles, setChronicles] = useState<ChronicleEvent[]>([
    {
      id: 'chr-001',
      timestamp: 'CHRONICLE 001 · CIJOHO',
      layer: 'soul',
      title: 'CHRONICLE 001 — CIJOHO GENESIS',
      detail:
        'Citizen Ahmad in Cijoho sent 10 GCU to his mother in 1 second. TANI LANGIT tower harvested. QALB is calm. WARIS is locked. AKASHA is eternal.',
      hash: '0xGALACTIC9F2B...CIJOHO001',
      author: 'KOSASIH · Node 001',
    },
    {
      id: 'chr-002',
      timestamp: 'PHASE 5 · ETERNALFORGE',
      layer: 'world',
      title: '1,000 Tani Langit Towers Online',
      detail: '50,000 kg Element Rice & 132,075 kWh solar generation synced across GCU Mesh.',
      hash: '0xTANILANGIT88C...1000TW',
      author: 'Tani Langit Collective',
    },
  ]);

  const [warisLocks, setWarisLocks] = useState<WarisLock[]>([
    {
      id: 'waris-001',
      beneficiary: 'Putra/Putri Cijoho Education Trust',
      amountTemporal: 500,
      lockYears: 10,
      unlockDate: '2036-11-27',
      status: 'LOCKED_10Y',
      txHash: '0xWARIS10Y...99A4',
    },
  ]);

  const [curhatList, setCurhatList] = useState<CurhatEntry[]>([
    {
      id: 'curhat-1',
      timestamp: 'Today · Node 001',
      ciphertext: 'HE-CKKS[0x7f9a21b4c8e012d9...88c3e1a0f4b2] (Unreadable by design)',
      moodScore: 3,
      verifiedHomomorphic: true,
    },
  ]);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const id = window.setInterval(() => {
      setCitizensOnline((prev) => prev + Math.floor(Math.random() * 5) + 1);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  const makeShortHash = (prefix: string) =>
    `${prefix}${Math.random().toString(16).slice(2, 10).toUpperCase()}...${Date.now().toString(16).slice(-4).toUpperCase()}`;

  const handleSendGcu = (to: string, amountGcu: number): ProofReceipt => {
    const receipt: ProofReceipt = {
      txHash: makeShortHash('0xGCU_'),
      from: `KOSASIH (${role} · Node 001)`,
      to,
      amountGcu,
      finalityMs: Number((0.4 + Math.random() * 0.45).toFixed(2)),
      zkProof: makeShortHash('ZK-STARK:'),
      timestamp: new Date().toLocaleTimeString(),
      village: 'CIJOHO 001',
    };
    setGcuBalance((prev) => Math.max(0, Number((prev - amountGcu).toFixed(2))));
    setGalacticScore((prev) => prev + 2);
    setLastReceipt(receipt);
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: receipt.timestamp,
        layer: 'money',
        title: `Sent ${amountGcu} GCU to ${to}`,
        detail: `Settled in ${receipt.finalityMs} ms via VoidTime Compute with ZK-STARK proof.`,
        hash: receipt.txHash,
        author: `KOSASIH (${role})`,
      },
      ...prev,
    ]);
    return receipt;
  };

  const handleBorrowGcu = (amountGcu: number) => {
    setGcuBalance((prev) => Number((prev + amountGcu).toFixed(2)));
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        layer: 'money',
        title: `Galactic Bank Zero-Collateral Line: +${amountGcu} GCU`,
        detail: `Approved instantly by Galactic Score (${galacticScore}) without asset collateral.`,
        hash: makeShortHash('0xBANK_'),
        author: 'GALACTIC BANK',
      },
      ...prev,
    ]);
  };

  const handleAddCurhat = (plaintext: string) => {
    const pseudoCipher = Array.from(plaintext)
      .slice(0, 18)
      .map((ch) => ch.charCodeAt(0).toString(16))
      .join('');
    const entry: CurhatEntry = {
      id: `curhat-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      ciphertext: `HE-SEALED[0x${pseudoCipher}${Math.random().toString(16).slice(2, 12)}]`,
      moodScore: 2,
      verifiedHomomorphic: true,
    };
    setCurhatList((prev) => [entry, ...prev]);
    setHeartScore((prev) => Math.min(100, prev + 2));
  };

  const handleCreateWarisLock = (beneficiary: string, amountTemporal: number) => {
    const unlockYear = new Date().getFullYear() + 10;
    const newLock: WarisLock = {
      id: `waris-${Date.now()}`,
      beneficiary,
      amountTemporal,
      lockYears: 10,
      unlockDate: `${unlockYear}-11-27`,
      status: 'LOCKED_10Y',
      txHash: makeShortHash('0xWARIS_'),
    };
    setWarisLocks((prev) => [newLock, ...prev]);
    setGalacticScore((prev) => prev + 10);
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        layer: 'law',
        title: `WARIS 10-Year Lock Created (${amountTemporal} WARIS)`,
        detail: `Protected for ${beneficiary} until ${newLock.unlockDate} under AEGIS 6-Layer security.`,
        hash: newLock.txHash,
        author: `KOSASIH (${role})`,
      },
      ...prev,
    ]);
  };

  const handlePublishChronicle = (title: string, detail: string) => {
    setGalacticScore((prev) => prev + 12);
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        layer: 'soul',
        title,
        detail,
        hash: makeShortHash('0xAKASHA_'),
        author: `KOSASIH (${role} · Cijoho 001)`,
      },
      ...prev,
    ]);
  };

  const navItems: Array<{ id: LayerId; icon: React.ReactNode; color: string }> = [
    { id: 'command', icon: <Home className="w-4 h-4" />, color: 'text-[#FFD700]' },
    { id: 'money', icon: <Coins className="w-4 h-4" />, color: 'text-[#FFD700]' },
    { id: 'brain', icon: <Brain className="w-4 h-4" />, color: 'text-[#8B5CF6]' },
    { id: 'world', icon: <Globe className="w-4 h-4" />, color: 'text-[#00E5A0]' },
    { id: 'heart', icon: <Heart className="w-4 h-4" />, color: 'text-[#FF2D55]' },
    { id: 'law', icon: <Scale className="w-4 h-4" />, color: 'text-[#00F0FF]' },
    { id: 'soul', icon: <Sparkles className="w-4 h-4" />, color: 'text-[#8B5CF6]' },
    { id: 'network', icon: <Network className="w-4 h-4" />, color: 'text-[#00F0FF]' },
  ];

  const selectLayer = (layer: LayerId) => {
    setActiveLayer(layer);
    setMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F4F4F6] flex flex-col">
      {/* Top Command Bar */}
      <header className="sticky top-0 z-30 bg-[#050505]/95 backdrop-blur border-b border-white/10 px-3 sm:px-6 py-3">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle Navigation"
              className="lg:hidden p-2 rounded-lg border border-white/15 text-[#D1D5DB] hover:text-white"
            >
              {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => selectLayer('command')}
              className="flex items-center gap-2.5 text-left min-w-0"
            >
              <Logo compact />
              <div className="min-w-0">
                <span className="font-display text-sm sm:text-base font-semibold tracking-wide text-[#FFD700] block truncate">
                  GALACTIC-CURRENCY COMMAND CENTER - NODE: CIJOHO 001
                </span>
                <span className="font-mono text-[11px] text-[#9CA3AF] block truncate">
                  {t.villageLabel} · {t.roleLabel}: {t.roles[role].label.toUpperCase()}
                </span>
              </div>
            </button>
          </div>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div className="flex items-center p-0.5 bg-[#0B0C10] border border-white/10 rounded-lg">
              {LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={`px-2.5 py-1 text-xs font-mono rounded-md transition-colors whitespace-nowrap ${
                    lang === l
                      ? 'bg-[#00F0FF] text-[#050505] font-semibold'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <div className="flex items-center p-0.5 bg-[#0B0C10] border border-white/10 rounded-lg">
              {ROLES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    role === r
                      ? 'bg-[#FFD700]/20 text-[#FFD700]'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {t.roles[r].label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSendModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold bg-[#FFD700] text-[#050505] rounded-lg hover:bg-[#FFD700]/90 transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              {t.sendGcuBtn}
            </button>
            <button
              type="button"
              onClick={() => setPublishModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium bg-[#0B0C10] text-[#F4F4F6] border border-white/15 rounded-lg hover:border-[#00F0FF]/50 transition-colors whitespace-nowrap shrink-0"
            >
              <Upload className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span className="hidden sm:inline">{t.publishBtn}</span>
            </button>
          </div>
        </div>

        <div className="md:hidden mt-2 pt-2 border-t border-white/10 flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-1 shrink-0">
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={`px-2 py-1 text-[11px] font-mono rounded ${
                  lang === l ? 'bg-[#00F0FF] text-[#050505] font-semibold' : 'text-[#9CA3AF]'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {ROLES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`px-2 py-1 text-[11px] rounded ${
                  role === r ? 'bg-[#FFD700]/20 text-[#FFD700]' : 'text-[#9CA3AF]'
                }`}
              >
                {t.roles[r].label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-[1600px] w-full mx-auto flex relative">
        <aside
          className={`${
            mobileNavOpen ? 'fixed inset-y-0 left-0 z-40 w-72 bg-[#050505] pt-20 px-4 pb-6 overflow-y-auto' : 'hidden'
          } lg:block lg:static lg:w-64 xl:w-72 shrink-0 border-r border-white/10 p-4 space-y-6`}
        >
          <div className="space-y-1">
            <p className="px-2 pb-1 font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
              7 Galactic Layers
            </p>
            {navItems.map((item) => {
              const info = t.layers[item.id];
              const active = activeLayer === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectLayer(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border transition-colors flex items-start gap-3 ${
                    active
                      ? 'bg-[#101218] border-[#FFD700]/50 text-[#F4F4F6]'
                      : 'bg-transparent border-transparent text-[#9CA3AF] hover:bg-[#0B0C10] hover:text-[#F4F4F6]'
                  }`}
                >
                  <span className={`mt-0.5 shrink-0 ${active ? item.color : 'text-[#9CA3AF]'}`}>
                    {item.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-xs font-semibold tracking-wide truncate">
                      {item.id === 'command' ? info.title : `${info.num}. ${info.title}`}
                    </span>
                    <span className="block text-[11px] text-[#9CA3AF] truncate">{info.subtitle}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2">
            <button
              type="button"
              onClick={() => {
                setGenesisOpen(true);
                setMobileNavOpen(false);
              }}
              className="w-full px-3 py-2.5 text-xs font-semibold bg-[#FFD700]/10 border border-[#FFD700]/40 text-[#FFD700] rounded-xl hover:bg-[#FFD700]/20 transition-colors flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              {t.replayGenesisBtn}
            </button>
            <p className="px-2 text-[11px] font-mono text-[#9CA3AF] leading-relaxed">
              {t.tagline}
            </p>
          </div>
        </aside>

        <main className="flex-1 min-w-0 p-4 sm:p-6">
          {activeLayer === 'command' && (
            <CommandCenter
              t={t}
              role={role}
              gcuBalance={gcuBalance}
              galacticScore={galacticScore}
              heartScore={heartScore}
              familySafe={familySafe}
              citizensOnline={citizensOnline}
              harmonyAxes={harmonyAxes}
              onNavigate={selectLayer}
              onOpenSendGcu={() => setSendModalOpen(true)}
              onReplayGenesis={() => setGenesisOpen(true)}
            />
          )}
          {activeLayer === 'money' && (
            <PrimeMoneyView
              gcuBalance={gcuBalance}
              galacticScore={galacticScore}
              onSendGcu={handleSendGcu}
              onBorrowGcu={handleBorrowGcu}
              lastReceipt={lastReceipt}
            />
          )}
          {activeLayer === 'brain' && <PrimeBrainView />}
          {activeLayer === 'world' && <PrimeWorldView citizensOnline={citizensOnline} />}
          {activeLayer === 'heart' && (
            <PrimeHeartView
              heartScore={heartScore}
              familySafe={familySafe}
              curhatList={curhatList}
              onAddCurhat={handleAddCurhat}
              onHeartCheck={(delta) => setHeartScore((p) => Math.min(100, p + delta))}
              onToggleFamilySafe={() => setFamilySafe(true)}
            />
          )}
          {activeLayer === 'law' && (
            <PrimeLawView warisLocks={warisLocks} onCreateWarisLock={handleCreateWarisLock} />
          )}
          {activeLayer === 'soul' && (
            <PrimeSoulView
              galacticScore={galacticScore}
              chronicles={chronicles}
              onPublishChronicle={handlePublishChronicle}
            />
          )}
          {activeLayer === 'network' && (
            <PrimeNetworkView
              t={t}
              harmonyAxes={harmonyAxes}
              onUpdateAxis={(k, v) => setHarmonyAxes((prev) => ({ ...prev, [k]: v }))}
              onResetHarmony={() => setHarmonyAxes(DEFAULT_HARMONY)}
            />
          )}
        </main>

        <aside className="hidden xl:block w-72 shrink-0 border-l border-white/10 p-4 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
            {t.rightPanelTitle}
          </p>

          <div className="p-4 bg-[#0B0C10] border border-white/10 rounded-xl space-y-3 font-mono text-xs">
            <div>
              <span className="text-[#9CA3AF] block">GALACTIC CITIZENS ONLINE</span>
              <span className="text-lg font-semibold text-[#00F0FF] tabular-nums">
                {citizensOnline.toLocaleString('en-US')}
              </span>
            </div>
            <div className="pt-2 border-t border-white/10">
              <span className="text-[#9CA3AF] block">TANI LANGIT TOWERS</span>
              <span className="text-sm text-[#00E5A0] tabular-nums">1,000 · 50t Rice · 132,075 kWh</span>
            </div>
            <div className="pt-2 border-t border-white/10">
              <span className="text-[#9CA3AF] block">WORLD HEART SCORE</span>
              <span className="text-sm text-[#FF2D55] tabular-nums">88 / 100 · Peaceful</span>
            </div>
            <div className="pt-2 border-t border-white/10">
              <span className="text-[#9CA3AF] block">GALACTIC BRAIN</span>
              <span className="text-sm text-[#8B5CF6]">HYPER · God Lock Active</span>
            </div>
          </div>

          <div className="p-4 bg-[#0B0C10] border border-white/10 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#FFD700]">AKASHA LIVE FEED</span>
              <button
                type="button"
                onClick={() => selectLayer('soul')}
                className="text-[11px] font-mono text-[#00F0FF] hover:underline"
              >
                All →
              </button>
            </div>
            <div className="space-y-2.5">
              {chronicles.slice(0, 4).map((c) => (
                <div key={c.id} className="pb-2.5 border-b border-white/5 last:border-b-0 last:pb-0 space-y-1">
                  <p className="text-xs font-medium text-[#F4F4F6] line-clamp-1">{c.title}</p>
                  <p className="text-[11px] text-[#9CA3AF] line-clamp-2">{c.detail}</p>
                  <p className="font-mono text-[10px] text-[#00E5A0]">{c.timestamp}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <footer className="border-t border-white/10 bg-[#050505] px-4 sm:px-6 py-5">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-[#9CA3AF]">
          <div className="space-y-1">
            <p className="text-[#D1D5DB] font-medium">
              MIT © 2024-2026 KOSASIH - AetherNova Forge - OmniGenesis AI
            </p>
            <p>Built by KOSASIH · Cijoho, Kuningan, West Java, Indonesia · For Every Civilization in the Galaxy</p>
          </div>
          <div className="md:text-right space-y-1 font-mono">
            <p className="text-[#FFD700]">AetherNova Forge · OmniGenesis AI · Galactic Currency Network</p>
            <p className="text-[#00E5A0]">{t.nodeStatus}</p>
          </div>
        </div>
      </footer>

      {sendModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md bg-[#0B0C10] border border-[#FFD700]/40 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-[#FFD700]">
                {t.sendGcuBtn} · 1-Second Settlement
              </h2>
              <button
                type="button"
                onClick={() => setSendModalOpen(false)}
                className="text-[#9CA3AF] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const amt = Number(quickAmount);
                if (!quickRecipient.trim() || !Number.isFinite(amt) || amt <= 0 || amt > gcuBalance) return;
                handleSendGcu(quickRecipient.trim(), amt);
              }}
              className="space-y-3"
            >
              <div>
                <label className="block font-mono text-xs text-[#9CA3AF] mb-1">RECIPIENT</label>
                <input
                  type="text"
                  value={quickRecipient}
                  onChange={(e) => setQuickRecipient(e.target.value)}
                  className="w-full px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm text-[#F4F4F6]"
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-[#9CA3AF] mb-1">
                  AMOUNT GCU (Available: {gcuBalance.toFixed(2)} GCU)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  max={gcuBalance}
                  value={quickAmount}
                  onChange={(e) => setQuickAmount(e.target.value)}
                  className="w-full px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm font-mono text-[#FFD700] tabular-nums"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 text-sm font-semibold bg-[#FFD700] text-[#050505] rounded-lg hover:bg-[#FFD700]/90"
              >
                Confirm &amp; Generate Proof Receipt
              </button>
            </form>

            {lastReceipt && (
              <div className="p-3 bg-[#050505] border border-[#00E5A0]/40 rounded-xl font-mono text-xs space-y-1">
                <p className="inline-flex items-center gap-1.5 text-[#00E5A0] font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  Settled {lastReceipt.amountGcu} GCU in {lastReceipt.finalityMs} ms
                </p>
                <p className="text-[#9CA3AF] truncate">TX: {lastReceipt.txHash}</p>
                <p className="text-[#8B5CF6] truncate">{lastReceipt.zkProof}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {publishModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md bg-[#0B0C10] border border-[#00F0FF]/40 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-[#00F0FF]">
                Publish Chronicle to AKASHA
              </h2>
              <button
                type="button"
                onClick={() => setPublishModalOpen(false)}
                className="text-[#9CA3AF] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!pubTitle.trim() || !pubDetail.trim()) return;
                handlePublishChronicle(pubTitle.trim(), pubDetail.trim());
                setPubTitle('');
                setPubDetail('');
                setPublishModalOpen(false);
                selectLayer('soul');
              }}
              className="space-y-3"
            >
              <input
                type="text"
                value={pubTitle}
                onChange={(e) => setPubTitle(e.target.value)}
                placeholder="Chronicle Title (e.g. Cijoho Tower #108 Harvest)"
                className="w-full px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm text-[#F4F4F6]"
              />
              <textarea
                rows={3}
                value={pubDetail}
                onChange={(e) => setPubDetail(e.target.value)}
                placeholder="Write a message for all Galactic Citizens across civilizations..."
                className="w-full px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm text-[#F4F4F6]"
              />
              <button
                type="submit"
                className="w-full py-2.5 text-sm font-semibold bg-[#00F0FF] text-[#050505] rounded-lg hover:bg-[#00F0FF]/90"
              >
                Publish to AKASHA Eternal Ledger
              </button>
            </form>
          </div>
        </div>
      )}

      <GenesisIntro
        open={genesisOpen}
        onClose={() => setGenesisOpen(false)}
        onBuildCivilization={() => {
          setGenesisOpen(false);
          selectLayer('world');
        }}
        role={role}
        onSelectRole={setRole}
        t={t}
      />
    </div>
  );
}

export default App;
