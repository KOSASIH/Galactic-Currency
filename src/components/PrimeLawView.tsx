import React, { useEffect, useState } from 'react';
import { FileCode2, Hourglass, Lock, Shield, ShieldCheck } from 'lucide-react';
import type { WarisLock } from '../lib/types.ts';

interface PrimeLawViewProps {
  warisLocks: WarisLock[];
  onCreateWarisLock: (beneficiary: string, amountTemporal: number, lockYears: number) => void;
}

const AEGIS_LAYERS = [
  {
    num: '01',
    name: 'Post-Quantum Cryptography',
    spec: 'CRYSTALS-Kyber + CRYSTALS-Dilithium (NIST standard)',
    detail: 'Lattice-based key encapsulation & signatures immune to Shor quantum decryption.',
  },
  {
    num: '02',
    name: 'Homomorphic Encryption',
    spec: 'Private computation on encrypted states',
    detail: 'Verify balances, curhat sentiment, and compliance without ever decrypting user data.',
  },
  {
    num: '03',
    name: 'Zero-Knowledge Proofs',
    spec: 'ZK-STARK transaction privacy',
    detail: 'Transparent post-quantum proofs with zero trusted setup.',
  },
  {
    num: '04',
    name: 'Multi-Party Computation',
    spec: 'Threshold signatures across civilizations',
    detail: 'No single node, corporation, or government holds unilateral signing authority.',
  },
  {
    num: '05',
    name: 'Quantum Key Distribution',
    spec: 'Unhackable entangled key exchange',
    detail: 'Bell-state eavesdropping detection across satellite and fiber relays.',
  },
  {
    num: '06',
    name: 'Neural Firewall',
    spec: 'AI-powered anomaly detection',
    detail: 'Real-time threat neutralization protecting village wallets and WARIS vaults.',
  },
];

const THREAT_VECTORS = [
  'Shor-4096 Quantum Key Decryption Probe',
  'Fiber QKD Photon Intercept Attempt',
  'Malformed ZK-STARK Double-Spend Forgery',
  'Plaintext Curhat Server Memory Scrape',
];

export const PrimeLawView: React.FC<PrimeLawViewProps> = ({
  warisLocks,
  onCreateWarisLock,
}) => {
  const [beneficiary, setBeneficiary] = useState('Ananda · Cijoho Child Trust');
  const [amount, setAmount] = useState('100');
  const [lockYears, setLockYears] = useState(10);
  const [simulateYearOffset, setSimulateYearOffset] = useState(0);

  const [selectedThreat, setSelectedThreat] = useState(THREAT_VECTORS[0]);
  const [auditReport, setAuditReport] = useState<{
    threat: string;
    blockedBy: string;
    latencyMs: number;
    hash: string;
  } | null>(null);

  const [chainInfo, setChainInfo] = useState<{
    chain_id: string;
    height: number;
    tps: number;
    zk_proofs: string;
    hash_algo: string;
  } | null>(null);

  useEffect(() => {
    fetch('/api/blockchain/status')
      .then((r) => r.json())
      .then((d) => setChainInfo(d))
      .catch(() => {});
  }, []);

  const handleLockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(amount);
    if (!beneficiary.trim() || !Number.isFinite(val) || val <= 0) return;
    onCreateWarisLock(beneficiary.trim(), val, lockYears);
  };

  const runThreatDrill = () => {
    const blockedBy = selectedThreat.includes('Shor')
      ? 'Layer 01 · CRYSTALS-Kyber-1024 + Dilithium'
      : selectedThreat.includes('QKD')
        ? 'Layer 05 · QKD Bell-State CHSH Detector'
        : selectedThreat.includes('ZK-STARK')
          ? 'Layer 03 · ZK-STARK Algebraic Soundness Gate'
          : 'Layer 02 + 06 · Homomorphic Isolation & Neural Firewall';
    const hash = Math.random().toString(16).slice(2, 14).toUpperCase();
    setAuditReport({
      threat: selectedThreat,
      blockedBy,
      latencyMs: Number((0.24 + Math.random() * 0.25).toFixed(2)),
      hash: `AEGIS-${hash}`,
    });
  };

  const currentSimYear = new Date().getFullYear() + simulateYearOffset;

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 bg-[#0B0C10] border border-[#00F0FF]/30 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#00F0FF]">05 · GALACTIC LAW — AEGIS + WARIS</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F6] text-balance">
            6-Layer AEGIS Post-Quantum Security &amp; 10-Year WARIS Inheritance
          </h1>
          <p className="text-sm text-[#9CA3AF]">
            Zero-Trust Security · EtherBio Symbiont Living Smart Contracts · Multi-Civilization Bridge
          </p>
        </div>
        {chainInfo && (
          <div className="font-mono text-xs bg-[#050505] border border-white/10 rounded-xl px-4 py-3 space-y-1 shrink-0">
            <p className="text-[#00E5A0]">CHAIN: {chainInfo.chain_id}</p>
            <p className="text-[#D1D5DB] tabular-nums">
              Height {chainInfo.height.toLocaleString('en-US')} · {chainInfo.zk_proofs} · {chainInfo.hash_algo}
            </p>
          </div>
        )}
      </div>

      <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#00F0FF]" />
            <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
              AEGIS Security — 6 Mandatory Defense Layers
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedThreat}
              onChange={(e) => setSelectedThreat(e.target.value)}
              className="px-2.5 py-1.5 bg-[#050505] border border-white/15 rounded-lg text-xs font-mono text-[#D1D5DB]"
            >
              {THREAT_VECTORS.map((tv) => (
                <option key={tv} value={tv}>{tv}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={runThreatDrill}
              className="px-3 py-1.5 text-xs font-semibold bg-[#00F0FF] text-[#050505] rounded-lg hover:bg-[#00F0FF]/90 whitespace-nowrap"
            >
              Simulate Attack Drill
            </button>
          </div>
        </div>

        {auditReport && (
          <div className="p-3 bg-[#050505] border border-[#00E5A0]/40 rounded-lg font-mono text-xs flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[#00E5A0]">
              <ShieldCheck className="w-4 h-4" />
              NEUTRALIZED in {auditReport.latencyMs} ms by {auditReport.blockedBy}
            </span>
            <span className="text-[#9CA3AF]">Audit Hash: {auditReport.hash}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {AEGIS_LAYERS.map((layer) => (
            <div key={layer.num} className="p-4 bg-[#050505] border border-white/10 rounded-xl space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#FFD700]">LAYER {layer.num}</span>
                <span className="text-[#00E5A0]">ACTIVE</span>
              </div>
              <h3 className="font-display text-sm font-semibold text-[#F4F4F6]">{layer.name}</h3>
              <p className="font-mono text-[11px] text-[#00F0FF]">{layer.spec}</p>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">{layer.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Hourglass className="w-5 h-5 text-[#FFD700]" />
              <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
                WARIS — Time-Locked Child Inheritance
              </h2>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-xs">
              <span className="text-[#9CA3AF]">Sim Year: {currentSimYear}</span>
              <button
                type="button"
                onClick={() => setSimulateYearOffset((y) => (y === 0 ? 10 : 0))}
                className="px-2 py-1 border border-[#FFD700]/40 text-[#FFD700] rounded hover:bg-[#FFD700]/10"
              >
                {simulateYearOffset === 0 ? '+10Y Preview' : 'Reset Year'}
              </button>
            </div>
          </div>

          <p className="text-sm text-[#D1D5DB]">
            Lock Temporal Coins into an immutable WARIS contract. The beneficiary can only unlock the vault once the full lock horizon matures.
          </p>

          <form onSubmit={handleLockSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-2">
            <input
              type="text"
              value={beneficiary}
              onChange={(e) => setBeneficiary(e.target.value)}
              placeholder="Child / Heir Name"
              className="sm:col-span-2 px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm text-[#F4F4F6]"
            />
            <select
              value={lockYears}
              onChange={(e) => setLockYears(Number(e.target.value))}
              className="px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm font-mono text-[#00F0FF]"
            >
              <option value={5}>5 Years</option>
              <option value={10}>10 Years</option>
              <option value={20}>20 Years</option>
            </select>
            <div className="flex gap-2">
              <input
                type="number"
                min={1}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-20 px-2.5 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm font-mono text-[#FFD700] tabular-nums"
              />
              <button
                type="submit"
                className="flex-1 px-3 py-2 text-xs font-semibold bg-[#FFD700] text-[#050505] rounded-lg hover:bg-[#FFD700]/90 whitespace-nowrap"
              >
                Lock
              </button>
            </div>
          </form>

          <div className="space-y-2">
            {warisLocks.map((lock) => {
              const unlockYear = Number(lock.unlockDate.split('-')[0]) || 2036;
              const isMatured = currentSimYear >= unlockYear || lock.status === 'MATURED';
              return (
                <div
                  key={lock.id}
                  className="p-3 bg-[#050505] border border-white/10 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono"
                >
                  <div>
                    <p className="text-[#F4F4F6] font-sans font-medium">{lock.beneficiary}</p>
                    <p className="text-[#9CA3AF]">
                      Unlock: {lock.unlockDate} ({lock.lockYears}Y) · {lock.txHash}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[#FFD700] tabular-nums">{lock.amountTemporal} WARIS</p>
                    <p className={`inline-flex items-center gap-1 ${isMatured ? 'text-[#00F0FF]' : 'text-[#00E5A0]'}`}>
                      <Lock className="w-3 h-3" /> {isMatured ? 'MATURED_UNLOCKABLE' : lock.status}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
          <div className="flex items-center gap-2">
            <FileCode2 className="w-5 h-5 text-[#00E5A0]" />
            <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
              EtherBio Symbiont &amp; Multi-Civ Bridge
            </h2>
          </div>
          <p className="text-xs text-[#D1D5DB] leading-relaxed">
            Living smart contracts adapt to ecological harvests, family safety, and inter-civilization treaties instead of freezing as rigid immutable bugs.
          </p>
          <div className="p-4 bg-[#050505] border border-white/10 rounded-xl font-mono text-xs space-y-2 text-[#D1D5DB]">
            <p className="text-[#00E5A0]">contract EtherBioWarisSymbiont &#123;</p>
            <p className="pl-3 text-[#9CA3AF]">require(block.year &gt;= lockYear + {lockYears});</p>
            <p className="pl-3 text-[#9CA3AF]">require(qalb.familySafe == true);</p>
            <p className="pl-3 text-[#00F0FF]">aegis.verifyZKStark(proof);</p>
            <p className="pl-3 text-[#FFD700]">bridge.routeTo(&quot;Cijoho-001&quot;, &quot;Arcturus&quot;);</p>
            <p className="text-[#00E5A0]">&#125;</p>
          </div>
          <div className="p-3 bg-[#050505] border border-white/10 rounded-lg text-xs text-[#9CA3AF]">
            Zero-Trust Security · No private keys or wallet secrets stored in client or server code. Simulation mode verified.
          </div>
        </div>
      </div>
    </div>
  );
};
