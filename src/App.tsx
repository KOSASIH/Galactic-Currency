import React, { useCallback, useEffect, useState } from 'react';
import {
  Brain,
  CheckCircle2,
  Coins,
  Download,
  Globe,
  Heart,
  Home,
  Menu,
  Network,
  RotateCcw,
  Scale,
  Search,
  Send,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { CommandCenter } from './components/CommandCenter.tsx';
import { CommandPalette } from './components/CommandPalette.tsx';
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
  GovernanceProposal,
  HarmonyAxes,
  Language,
  LayerId,
  ProofReceipt,
  Role,
  WarisLock,
} from './lib/types.ts';

const STORAGE_KEY = 'gc_civilization_state_v6';

const DEFAULT_HARMONY: HarmonyAxes = {
  economy: 96,
  brain: 98,
  ecology: 94,
  heart: 88,
  law: 97,
  soul: 93,
  network: 93,
};

const DEFAULT_HOLDINGS: Record<string, number> = {
  GCU: 10158.3,
  CIJOHO: 120,
  BERAS: 50,
  SOLAR: 250,
  QALB: 12,
  ARC: 12.5,
  OMNI: 25,
  OGEN: 40,
  ANF: 80,
  WARIS: 500,
};

const INITIAL_CHRONICLES: ChronicleEvent[] = [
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
];

const INITIAL_WARIS: WarisLock[] = [
  {
    id: 'waris-001',
    beneficiary: 'Putra/Putri Cijoho Education Trust',
    amountTemporal: 500,
    lockYears: 10,
    unlockDate: '2036-11-27',
    status: 'LOCKED_10Y',
    txHash: '0xWARIS10Y...99A4',
  },
];

const INITIAL_CURHAT: CurhatEntry[] = [
  {
    id: 'curhat-1',
    timestamp: 'Today · Node 001',
    ciphertext: 'HE-CKKS[0x7f9a21b4c8e012d9...88c3e1a0f4b2] (Unreadable by design)',
    moodScore: 3,
    verifiedHomomorphic: true,
  },
];

const INITIAL_PROPOSALS: GovernanceProposal[] = [
  {
    id: 'OIP-01',
    title: 'Allocate 20% Q4 Royalties to Cijoho 001 Solar Microgrid Expansion',
    category: 'Tani Langit & Ecology',
    votesFor: 18420,
    votesAgainst: 310,
    quorumPct: 92,
    royaltyAllocation: '20% $OMNI / $OGEN Pool',
  },
  {
    id: 'OIP-02',
    title: 'Open Zero-Fee Nusantara ↔ Arcturian GCU Liquidity Corridor',
    category: 'Multi-Civilization Bridge',
    votesFor: 14950,
    votesAgainst: 680,
    quorumPct: 84,
    royaltyAllocation: 'Cross-Galaxy DEX Route',
  },
  {
    id: 'OIP-03',
    title: 'Endow 10,000 WARIS Temporal Coins for Rural Science Fellowships',
    category: 'WARIS & Education',
    votesFor: 21100,
    votesAgainst: 195,
    quorumPct: 95,
    royaltyAllocation: '10-Year Time-Locked Trust',
  },
];

const ROLES: Role[] = ['Galactic Citizen', 'Founder', 'Builder', 'Guardian'];
const LANGS: Language[] = ['EN', 'ID', 'SU'];

interface PersistedState {
  lang?: Language;
  role?: Role;
  holdings?: Record<string, number>;
  galacticScore?: number;
  bankDebt?: number;
  heartScore?: number;
  berasKg?: number;
  solarKwh?: number;
  royaltyClaimableGcu?: number;
  familySafe?: boolean;
  harmonyAxes?: HarmonyAxes;
  chronicles?: ChronicleEvent[];
  warisLocks?: WarisLock[];
  curhatList?: CurhatEntry[];
  proposals?: GovernanceProposal[];
}

function loadSavedState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as PersistedState;
  } catch {
    return {};
  }
}

export function App() {
  const [saved] = useState<PersistedState>(() => loadSavedState());

  const [lang, setLang] = useState<Language>(saved.lang ?? 'EN');
  const [role, setRole] = useState<Role>(saved.role ?? 'Founder');
  const [activeLayer, setActiveLayer] = useState<LayerId>('command');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [genesisOpen, setGenesisOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [brainTargetSymbol, setBrainTargetSymbol] = useState('GCU');

  // Multi-Asset Portfolio & Civilization State
  const [holdings, setHoldings] = useState<Record<string, number>>(saved.holdings ?? DEFAULT_HOLDINGS);
  const [galacticScore, setGalacticScore] = useState<number>(saved.galacticScore ?? 9856);
  const [bankDebt, setBankDebt] = useState<number>(saved.bankDebt ?? 0);
  const [heartScore, setHeartScore] = useState<number>(saved.heartScore ?? 85);
  const [berasKg, setBerasKg] = useState<number>(saved.berasKg ?? 50000);
  const [solarKwh, setSolarKwh] = useState<number>(saved.solarKwh ?? 132075);
  const [royaltyClaimableGcu, setRoyaltyClaimableGcu] = useState<number>(saved.royaltyClaimableGcu ?? 48.25);
  const [familySafe, setFamilySafe] = useState<boolean>(saved.familySafe ?? true);
  const [citizensOnline, setCitizensOnline] = useState<number>(100003160);
  const [harmonyAxes, setHarmonyAxes] = useState<HarmonyAxes>(saved.harmonyAxes ?? DEFAULT_HARMONY);

  const [lastReceipt, setLastReceipt] = useState<ProofReceipt | null>(null);
  const [sendModalOpen, setSendModalOpen] = useState(false);
  const [quickRecipient, setQuickRecipient] = useState('Citizen Ahmad · Cijoho 001');
  const [quickAmount, setQuickAmount] = useState('0.1');

  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [pubTitle, setPubTitle] = useState('');
  const [pubDetail, setPubDetail] = useState('');

  const [chronicles, setChronicles] = useState<ChronicleEvent[]>(saved.chronicles ?? INITIAL_CHRONICLES);
  const [warisLocks, setWarisLocks] = useState<WarisLock[]>(saved.warisLocks ?? INITIAL_WARIS);
  const [curhatList, setCurhatList] = useState<CurhatEntry[]>(saved.curhatList ?? INITIAL_CURHAT);
  const [proposals, setProposals] = useState<GovernanceProposal[]>(saved.proposals ?? INITIAL_PROPOSALS);

  const gcuBalance = holdings.GCU ?? 0;
  const qalbTokens = holdings.QALB ?? 0;
  const t = TRANSLATIONS[lang];

  // Persist changes locally
  useEffect(() => {
    try {
      const payload: PersistedState = {
        lang,
        role,
        holdings,
        galacticScore,
        bankDebt,
        heartScore,
        berasKg,
        solarKwh,
        royaltyClaimableGcu,
        familySafe,
        harmonyAxes,
        chronicles: chronicles.slice(0, 40),
        warisLocks: warisLocks.slice(0, 20),
        curhatList: curhatList.slice(0, 20),
        proposals,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    lang,
    role,
    holdings,
    galacticScore,
    bankDebt,
    heartScore,
    berasKg,
    solarKwh,
    royaltyClaimableGcu,
    familySafe,
    harmonyAxes,
    chronicles,
    warisLocks,
    curhatList,
    proposals,
  ]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setSendModalOpen(false);
        setPublishModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCitizensOnline((prev) => prev + Math.floor(Math.random() * 5) + 1);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  const makeShortHash = (prefix: string) =>
    `${prefix}${Math.random().toString(16).slice(2, 10).toUpperCase()}...${Date.now().toString(16).slice(-4).toUpperCase()}`;

  const updateHolding = (symbol: string, delta: number) => {
    setHoldings((prev) => {
      const nextVal = Math.max(0, Number(((prev[symbol] ?? 0) + delta).toFixed(4)));
      return { ...prev, [symbol]: nextVal };
    });
  };

  const handleSendGcu = async (to: string, amountGcu: number): Promise<ProofReceipt> => {
    const fromLabel = `KOSASIH (${role} · Node 001)`;
    let receipt: ProofReceipt = {
      txHash: makeShortHash('0xGCU_'),
      from: fromLabel,
      to,
      amountGcu,
      finalityMs: Number((0.4 + Math.random() * 0.45).toFixed(2)),
      zkProof: makeShortHash('ZK-STARK:'),
      timestamp: new Date().toLocaleTimeString(),
      village: 'CIJOHO 001',
    };

    try {
      const res = await fetch('/api/tx/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: fromLabel, to, amountGcu }),
      });
      if (res.ok) {
        const serverReceipt = (await res.json()) as ProofReceipt;
        if (serverReceipt.txHash && serverReceipt.zkProof) {
          receipt = serverReceipt;
        }
      }
    } catch {
      // Fallback receipt stays active offline
    }

    updateHolding('GCU', -amountGcu);
    setGalacticScore((prev) => prev + 2);
    setLastReceipt(receipt);
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: receipt.timestamp,
        layer: 'money',
        title: `Sent ${amountGcu} GCU to ${to}`,
        detail: `Settled in ${receipt.finalityMs} ms via VoidTime Compute with SHA3-512 ZK-STARK proof.`,
        hash: receipt.txHash,
        author: fromLabel,
      },
      ...prev,
    ]);
    return receipt;
  };

  const handleBorrowGcu = (amountGcu: number) => {
    updateHolding('GCU', amountGcu);
    setBankDebt((prev) => Number((prev + amountGcu).toFixed(2)));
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

  const handleRepayGcu = (amountGcu: number) => {
    updateHolding('GCU', -amountGcu);
    setBankDebt((prev) => Math.max(0, Number((prev - amountGcu).toFixed(2))));
    setGalacticScore((prev) => prev + 5);
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        layer: 'money',
        title: `Galactic Bank Repaid: ${amountGcu} GCU`,
        detail: `Zero-collateral credit line repaid early · Galactic Score +5.`,
        hash: makeShortHash('0xREPAY_'),
        author: `KOSASIH (${role})`,
      },
      ...prev,
    ]);
  };

  const handleSwapToken = (fromSym: string, toSym: string, amountFrom: number, rate: number) => {
    const received = Number((amountFrom * rate).toFixed(4));
    setHoldings((prev) => ({
      ...prev,
      [fromSym]: Math.max(0, Number(((prev[fromSym] ?? 0) - amountFrom).toFixed(4))),
      [toSym]: Number(((prev[toSym] ?? 0) + received).toFixed(4)),
    }));
    setGalacticScore((prev) => prev + 1);
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        layer: 'money',
        title: `Atomic Swap: ${amountFrom} ${fromSym} → ${received} ${toSym}`,
        detail: `Zero-slippage cross-family settlement executed across Galactic DEX.`,
        hash: makeShortHash('0xSWAP_'),
        author: `KOSASIH (${role})`,
      },
      ...prev,
    ]);
  };

  const handleClaimRoyalties = () => {
    if (royaltyClaimableGcu <= 0) return;
    const claimed = royaltyClaimableGcu;
    updateHolding('GCU', claimed);
    setRoyaltyClaimableGcu(0);
    setGalacticScore((prev) => prev + 3);
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        layer: 'money',
        title: `Claimed $OMNI / $OGEN Revenue Share: +${claimed.toFixed(2)} GCU`,
        detail: `20% OmniGenesis innovation royalties distributed to $OMNI & $OGEN holders.`,
        hash: makeShortHash('0xROYALTY_'),
        author: 'OmniGenesis Treasury',
      },
      ...prev,
    ]);
  };

  const handleVoteProposal = (proposalId: string, vote: 'FOR' | 'AGAINST') => {
    const weight = Math.max(1, Math.round((holdings.OMNI ?? 0) + (holdings.OGEN ?? 0)));
    setProposals((prev) =>
      prev.map((p) => {
        if (p.id !== proposalId || p.userVoted) return p;
        return {
          ...p,
          votesFor: vote === 'FOR' ? p.votesFor + weight : p.votesFor,
          votesAgainst: vote === 'AGAINST' ? p.votesAgainst + weight : p.votesAgainst,
          quorumPct: Math.min(100, p.quorumPct + 1),
          userVoted: vote,
        };
      })
    );
    setGalacticScore((prev) => prev + 5);
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        layer: 'law',
        title: `Governance Vote (${proposalId}: ${vote})`,
        detail: `Cast ${weight} $OMNI+$OGEN voting weight via AEGIS Multi-Party Computation.`,
        hash: makeShortHash('0xVOTE_'),
        author: `KOSASIH (${role})`,
      },
      ...prev,
    ]);
  };

  const handleCaptureArbitrage = (gainGcu: number, route: string) => {
    updateHolding('GCU', gainGcu);
    setGalacticScore((prev) => prev + 3);
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        layer: 'brain',
        title: `Autonomous Trading AI: +${gainGcu} GCU (${route})`,
        detail: `PsiWave + EternalEcho Liquidity Mesh captured spread in <0.8 ms.`,
        hash: makeShortHash('0xARB_'),
        author: 'AGI Nexus Trading AI',
      },
      ...prev,
    ]);
  };

  const handleHarvestTower = (clusterName: string, berasGain: number, kwhGain: number) => {
    setBerasKg((prev) => prev + berasGain);
    setSolarKwh((prev) => prev + kwhGain);
    setHoldings((prev) => ({
      ...prev,
      BERAS: Number(((prev.BERAS ?? 0) + berasGain * 0.1).toFixed(2)),
      SOLAR: Number(((prev.SOLAR ?? 0) + kwhGain * 0.1).toFixed(2)),
    }));
    setGalacticScore((prev) => prev + 4);
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        layer: 'world',
        title: `Tani Langit Harvest (${clusterName})`,
        detail: `Minted +${berasGain} kg BERAS Element Rice & +${kwhGain} kWh SOLAR credit.`,
        hash: makeShortHash('0xHARVEST_'),
        author: 'Tani Langit Node',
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

  const handleHeartCheck = useCallback((delta: number) => {
    setHeartScore((prev) => Math.min(100, prev + delta));
  }, []);

  const handleConvertHeartToQalb = () => {
    updateHolding('QALB', 2);
    setGalacticScore((prev) => prev + 2);
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        layer: 'heart',
        title: `QALB Bio-Token Mint (+2.0 QALB)`,
        detail: `Converted verified calm heart resonance (${heartScore}/100) into Bio-Token value.`,
        hash: makeShortHash('0xQALB_'),
        author: `QALB Sanctuary`,
      },
      ...prev,
    ]);
  };

  const handleExecuteTelepathicIntent = async (intentText: string) => {
    await handleSendGcu('Citizen Mother · Cijoho 001', 0.1);
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        layer: 'heart',
        title: `Telepathic Intent Fulfilled (QALB Gate ${heartScore}/100)`,
        detail: intentText,
        hash: makeShortHash('0xINTENT_'),
        author: `KOSASIH (${role})`,
      },
      ...prev,
    ]);
  };

  const handleCreateWarisLock = (beneficiary: string, amountTemporal: number, lockYears = 10) => {
    const unlockYear = new Date().getFullYear() + lockYears;
    const newLock: WarisLock = {
      id: `waris-${Date.now()}`,
      beneficiary,
      amountTemporal,
      lockYears,
      unlockDate: `${unlockYear}-11-27`,
      status: 'LOCKED_10Y',
      txHash: makeShortHash('0xWARIS_'),
    };
    setWarisLocks((prev) => [newLock, ...prev]);
    updateHolding('WARIS', amountTemporal);
    setGalacticScore((prev) => prev + 10);
    setChronicles((prev) => [
      {
        id: `chr-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        layer: 'law',
        title: `WARIS ${lockYears}-Year Lock Created (${amountTemporal} WARIS)`,
        detail: `Protected for ${beneficiary} until ${newLock.unlockDate} under AEGIS 6-Layer security.`,
        hash: newLock.txHash,
        author: `KOSASIH (${role})`,
      },
      ...prev,
    ]);
  };

  const handlePublishChronicle = async (title: string, detail: string) => {
    const author = `KOSASIH (${role} · Cijoho 001)`;
    let entry: ChronicleEvent = {
      id: `chr-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      layer: 'soul',
      title,
      detail,
      hash: makeShortHash('0xAKASHA_'),
      author,
    };

    try {
      const res = await fetch('/api/chronicles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, detail, author, layer: 'soul' }),
      });
      if (res.ok) {
        const created = (await res.json()) as ChronicleEvent;
        if (created.hash) entry = created;
      }
    } catch {
      // Offline fallback preserved
    }

    setGalacticScore((prev) => prev + 12);
    setChronicles((prev) => [entry, ...prev]);
  };

  const handleExportSnapshot = () => {
    const snapshot = {
      project: 'Galactic-Currency (GCU)',
      exportedAt: new Date().toISOString(),
      role,
      lang,
      holdings,
      galacticScore,
      bankDebt,
      heartScore,
      berasKg,
      solarKwh,
      royaltyClaimableGcu,
      harmonyAxes,
      proposals,
      warisLocks,
      chronicles,
    };
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `galactic-currency-snapshot-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetGenesis = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setLang('EN');
    setRole('Founder');
    setHoldings(DEFAULT_HOLDINGS);
    setGalacticScore(9856);
    setBankDebt(0);
    setHeartScore(85);
    setBerasKg(50000);
    setSolarKwh(132075);
    setRoyaltyClaimableGcu(48.25);
    setFamilySafe(true);
    setHarmonyAxes(DEFAULT_HARMONY);
    setChronicles(INITIAL_CHRONICLES);
    setWarisLocks(INITIAL_WARIS);
    setCurhatList(INITIAL_CURHAT);
    setProposals(INITIAL_PROPOSALS);
    setLastReceipt(null);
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
              onClick={() => setPaletteOpen(true)}
              aria-label="Open Command Palette"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-mono bg-[#0B0C10] text-[#9CA3AF] border border-white/15 rounded-lg hover:text-[#00F0FF] hover:border-[#00F0FF]/50 transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Ctrl+K</span>
            </button>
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
              holdings={holdings}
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
              holdings={holdings}
              gcuBalance={gcuBalance}
              galacticScore={galacticScore}
              bankDebt={bankDebt}
              berasKg={berasKg}
              solarKwh={solarKwh}
              qalbTokens={qalbTokens}
              royaltyClaimableGcu={royaltyClaimableGcu}
              onSendGcu={handleSendGcu}
              onBorrowGcu={handleBorrowGcu}
              onRepayGcu={handleRepayGcu}
              onSwapToken={handleSwapToken}
              onClaimRoyalties={handleClaimRoyalties}
              onInspectInBrain={(sym) => {
                setBrainTargetSymbol(sym);
                selectLayer('brain');
              }}
              lastReceipt={lastReceipt}
            />
          )}
          {activeLayer === 'brain' && (
            <PrimeBrainView
              initialForecastSymbol={brainTargetSymbol}
              onCaptureArbitrage={handleCaptureArbitrage}
            />
          )}
          {activeLayer === 'world' && (
            <PrimeWorldView
              citizensOnline={citizensOnline}
              berasKg={berasKg}
              solarKwh={solarKwh}
              onHarvestTower={handleHarvestTower}
            />
          )}
          {activeLayer === 'heart' && (
            <PrimeHeartView
              heartScore={heartScore}
              qalbTokens={qalbTokens}
              familySafe={familySafe}
              curhatList={curhatList}
              onAddCurhat={handleAddCurhat}
              onHeartCheck={handleHeartCheck}
              onToggleFamilySafe={() => setFamilySafe(true)}
              onConvertHeartToQalb={handleConvertHeartToQalb}
              onExecuteTelepathicIntent={handleExecuteTelepathicIntent}
            />
          )}
          {activeLayer === 'law' && (
            <PrimeLawView
              warisLocks={warisLocks}
              proposals={proposals}
              omniVotingPower={Math.round((holdings.OMNI ?? 0) + (holdings.OGEN ?? 0))}
              latestReceipt={lastReceipt}
              onCreateWarisLock={handleCreateWarisLock}
              onVoteProposal={handleVoteProposal}
            />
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
              onApplyHarmonyPreset={(axes) => setHarmonyAxes(axes)}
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
              <span className="text-sm text-[#00E5A0] tabular-nums">
                1,000 · {(berasKg / 1000).toFixed(1)}t Rice · {solarKwh.toLocaleString('en-US')} kWh
              </span>
            </div>
            <div className="pt-2 border-t border-white/10">
              <span className="text-[#9CA3AF] block">QALB HEART SCORE</span>
              <span className="text-sm text-[#FF2D55] tabular-nums">
                {heartScore} / 100 · {qalbTokens.toFixed(1)} QALB
              </span>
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

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleExportSnapshot}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-[11px] font-mono bg-[#0B0C10] border border-white/10 rounded-lg text-[#00F0FF] hover:border-[#00F0FF]/50"
            >
              <Download className="w-3.5 h-3.5" />
              Export JSON
            </button>
            <button
              type="button"
              onClick={handleResetGenesis}
              className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[11px] font-mono bg-[#0B0C10] border border-white/10 rounded-lg text-[#9CA3AF] hover:text-[#FF2D55] hover:border-[#FF2D55]/40"
              title="Reset local state to Genesis baseline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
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
              onSubmit={async (e) => {
                e.preventDefault();
                const amt = Number(quickAmount);
                if (!quickRecipient.trim() || !Number.isFinite(amt) || amt <= 0 || amt > gcuBalance) return;
                await handleSendGcu(quickRecipient.trim(), amt);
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
                Confirm &amp; Generate ZK-STARK Receipt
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
              onSubmit={async (e) => {
                e.preventDefault();
                if (!pubTitle.trim() || !pubDetail.trim()) return;
                await handlePublishChronicle(pubTitle.trim(), pubDetail.trim());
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

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        t={t}
        onSelectLayer={selectLayer}
        onSelectLang={setLang}
        onOpenSendGcu={() => setSendModalOpen(true)}
        onReplayGenesis={() => setGenesisOpen(true)}
      />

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
