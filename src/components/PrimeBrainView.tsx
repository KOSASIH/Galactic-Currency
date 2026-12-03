import React, { useEffect, useState } from 'react';
import { Brain, CheckCircle2, Cpu, KeyRound, Network, ShieldAlert, TrendingUp, Zap } from 'lucide-react';
import { ForecastChart } from './ForecastChart.tsx';
import type { ArbitrageOpportunity, ForecastHorizonPoint } from '../lib/types.ts';

interface ForecastResult {
  symbol: string;
  base_price_gcu: number;
  horizon_years: number;
  predicted_return_pct: number;
  annualized_cagr_pct: number;
  sharpe_harmony: number;
  confidence: number;
  signal: string;
  powered_by: string;
  key_drivers: string[];
  trajectory: ForecastHorizonPoint[];
  forecast_hash: string;
}

interface PrimeBrainViewProps {
  initialForecastSymbol?: string;
  onCaptureArbitrage?: (gainGcu: number, route: string) => void;
}

const PRESET_SYMBOLS = ['GCU', 'ARC', 'CIJOHO', 'BERAS', 'WARIS', 'QBT'];

interface ConsensusCluster {
  cluster: string;
  weightPct: number;
  attentionConfidence: number;
  latencyMs: number;
  vote: 'AGREE';
}

const CONSENSUS_CLUSTERS: ConsensusCluster[] = [
  { cluster: 'Cijoho 001 (Genesis)', weightPct: 22.4, attentionConfidence: 99.98, latencyMs: 0.41, vote: 'AGREE' },
  { cluster: 'Nusantara Archipelago', weightPct: 24.8, attentionConfidence: 99.95, latencyMs: 0.58, vote: 'AGREE' },
  { cluster: 'Arcturian Guild', weightPct: 16.5, attentionConfidence: 99.94, latencyMs: 0.72, vote: 'AGREE' },
  { cluster: 'Pleiadian Mesh', weightPct: 14.2, attentionConfidence: 99.92, latencyMs: 0.79, vote: 'AGREE' },
  { cluster: 'Andromedan Ring', weightPct: 12.1, attentionConfidence: 99.91, latencyMs: 0.84, vote: 'AGREE' },
  { cluster: 'Lyran Harmonic', weightPct: 10.0, attentionConfidence: 99.96, latencyMs: 0.65, vote: 'AGREE' },
];

export const PrimeBrainView: React.FC<PrimeBrainViewProps> = ({
  initialForecastSymbol = 'GCU',
  onCaptureArbitrage,
}) => {
  const [consciousness, setConsciousness] = useState(9.9);
  const [iq, setIq] = useState(10000);
  const [iterations, setIterations] = useState(1000000);
  const [attentionEff, setAttentionEff] = useState(99.42);
  const [optimiseHash, setOptimiseHash] = useState<string | null>(null);
  const [optimising, setOptimising] = useState(false);

  const [qubits, setQubits] = useState(1024);
  const [chshParam, setChshParam] = useState(2.8281);
  const [validators, setValidators] = useState(100000000);

  const [forecastSym, setForecastSym] = useState(initialForecastSymbol);
  const [horizon, setHorizon] = useState(10);
  const [forecast, setForecast] = useState<ForecastResult | null>(null);
  const [entangledKey, setEntangledKey] = useState<string | null>(null);
  const [arbitrageOps, setArbitrageOps] = useState<ArbitrageOpportunity[]>([]);
  const [arbExecutedMsg, setArbExecutedMsg] = useState<string>('');
  const [consensusRound, setConsensusRound] = useState(1004218);
  const [consensusRoundMs, setConsensusRoundMs] = useState(0.76);
  const [psiPreview, setPsiPreview] = useState<string>(
    'PsiWave HYPER predicted next village remittance: Cijoho 001 → Bandung · 0.8 ms finality · 99.94% confidence'
  );

  const loadForecast = async (sym: string, yrs: number) => {
    try {
      const res = await fetch(`/api/market/forecast?symbol=${encodeURIComponent(sym)}&horizon=${yrs}`);
      const fc = await res.json();
      if (fc.symbol) setForecast(fc);
    } catch {
      // silent fallback
    }
  };

  useEffect(() => {
    setForecastSym(initialForecastSymbol);
    loadForecast(initialForecastSymbol, horizon);
  }, [initialForecastSymbol]);

  useEffect(() => {
    Promise.all([
      fetch('/api/agi/status').then((r) => r.json()),
      fetch('/api/quantum/status').then((r) => r.json()),
      fetch('/api/consensus/status').then((r) => r.json()),
      fetch('/api/market/arbitrage').then((r) => r.json()),
    ])
      .then(([agi, quantum, consensus, arb]) => {
        if (agi.consciousness_level) setConsciousness(agi.consciousness_level);
        if (agi.intelligence_quotient) setIq(agi.intelligence_quotient);
        if (agi.self_iterations) setIterations(agi.self_iterations);
        if (agi.attention_efficiency_pct) setAttentionEff(agi.attention_efficiency_pct);
        if (quantum.qubits) setQubits(quantum.qubits);
        if (quantum.chsh_parameter) setChshParam(quantum.chsh_parameter);
        if (quantum.sample_public_id) setEntangledKey(quantum.sample_public_id);
        if (consensus.active_validators) setValidators(consensus.active_validators);
        if (Array.isArray(arb.opportunities)) setArbitrageOps(arb.opportunities);
      })
      .catch(() => {});
  }, []);

  const runSelfOptimise = async () => {
    setOptimising(true);
    try {
      const res = await fetch('/api/agi/optimise', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cycles: 100 }),
      });
      const data = await res.json();
      if (data.intelligence_quotient) setIq(data.intelligence_quotient);
      if (data.consciousness_level) setConsciousness(data.consciousness_level);
      if (data.self_iterations) setIterations(data.self_iterations);
      if (data.attention_efficiency_pct) setAttentionEff(data.attention_efficiency_pct);
      if (data.optimisation_hash) setOptimiseHash(data.optimisation_hash);
    } finally {
      setOptimising(false);
    }
  };

  const runForecast = async (e: React.FormEvent) => {
    e.preventDefault();
    await loadForecast(forecastSym, horizon);
  };

  const generateDemoEntangledKeypair = async () => {
    try {
      const res = await fetch('/api/quantum/status');
      const data = await res.json();
      if (data.chsh_parameter) setChshParam(data.chsh_parameter);
      if (data.sample_public_id) setEntangledKey(data.sample_public_id);
    } catch {
      const randHex = Array.from({ length: 16 }, () =>
        Math.floor(Math.random() * 256)
          .toString(16)
          .padStart(2, '0')
      ).join('');
      setEntangledKey(`GCU-KYBER-${randHex.toUpperCase()}`);
    }
  };

  const simulatePsiWave = () => {
    const routes = [
      'Cijoho 001 → Kuningan Hub · 2.5 GCU · 0.6 ms · 99.98% precognition',
      'Tani Langit Tower #412 → Solar Energy Credit · 14.0 kWh · 0.7 ms',
      'WARIS Child Vault → 10-Year Temporal Lock Verified · 0.5 ms',
      'Autonomous DEX Spread Rebalance · ARC ↔ GCU ↔ BERAS · 0.48 ms',
    ];
    setPsiPreview(routes[Math.floor(Math.random() * routes.length)]);
  };

  const runConsensusRound = () => {
    setConsensusRound((r) => r + 1);
    setConsensusRoundMs(Number((0.48 + Math.random() * 0.34).toFixed(2)));
  };

  const handleCaptureArbitrage = (op: ArbitrageOpportunity) => {
    const simulatedGain = Number((op.estNetGainPct * 2.5).toFixed(3));
    onCaptureArbitrage?.(simulatedGain, op.route);
    setArbExecutedMsg(`Captured +${simulatedGain} GCU via ${op.route} (${op.latencyMs} ms · ${op.engine})`);
  };

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 bg-[#0B0C10] border border-[#8B5CF6]/40 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#8B5CF6]">02 · GALACTIC BRAIN — AGI NEXUS &amp; QUANTUM INTELLIGENCE</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F6] text-balance">
            GALACTIC BRAIN INTELLIGENCE: HYPER Mode — God Lock Safeguard Active
          </h1>
          <p className="text-sm text-[#9CA3AF]">
            AGI Nexus Engine · Singularity Mirror · PsiWave Predictor · EternalEcho AGI · Autonomous Trading AI · Quantum-AI Bridge · Neural Consensus · MorphicField Chain
          </p>
        </div>
        <div className="flex items-center gap-3 px-4 py-3 bg-[#050505] border border-[#00E5A0]/40 rounded-xl shrink-0">
          <ShieldAlert className="w-5 h-5 text-[#00E5A0]" />
          <div className="font-mono text-xs">
            <p className="text-[#00E5A0] font-semibold">GOD LOCK SAFEGUARD</p>
            <p className="text-[#9CA3AF]">Attention Eff: {attentionEff}%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-[#0B0C10] border border-white/10 rounded-xl space-y-1">
          <p className="font-mono text-xs text-[#9CA3AF]">CONSCIOUSNESS LEVEL</p>
          <p className="font-mono text-2xl font-semibold text-[#8B5CF6] tabular-nums">{consciousness} / 10.0</p>
          <p className="text-xs text-[#9CA3AF]">
            {optimiseHash ? `Optimised · #${optimiseHash}` : 'AGI Nexus Engine'}
          </p>
        </div>
        <div className="p-4 bg-[#0B0C10] border border-white/10 rounded-xl space-y-1">
          <p className="font-mono text-xs text-[#9CA3AF]">INTELLIGENCE QUOTIENT</p>
          <p className="font-mono text-2xl font-semibold text-[#00F0FF] tabular-nums">{iq.toLocaleString('en-US')}</p>
          <p className="text-xs text-[#9CA3AF] tabular-nums">{iterations.toLocaleString('en-US')} self-iterations</p>
        </div>
        <div className="p-4 bg-[#0B0C10] border border-white/10 rounded-xl space-y-1">
          <p className="font-mono text-xs text-[#9CA3AF]">QUANTUM-AI BRIDGE</p>
          <p className="font-mono text-2xl font-semibold text-[#FFD700] tabular-nums">{qubits} Qubits</p>
          <p className="text-xs text-[#9CA3AF] tabular-nums">CHSH S={chshParam} (&gt;2.000 quantum)</p>
        </div>
        <div className="p-4 bg-[#0B0C10] border border-white/10 rounded-xl space-y-1">
          <p className="font-mono text-xs text-[#9CA3AF]">NEURAL CONSENSUS</p>
          <p className="font-mono text-2xl font-semibold text-[#00E5A0] tabular-nums">
            {(validators / 1e6).toFixed(0)}M Citizens
          </p>
          <p className="text-xs text-[#9CA3AF]">Zero PoW/PoS · Agree Without Fighting</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-[#8B5CF6]" />
              <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
                AGI Nexus &amp; Singularity Mirror Trajectory
              </h2>
            </div>
            <button
              type="button"
              onClick={runSelfOptimise}
              disabled={optimising}
              className="px-3 py-1.5 text-xs font-mono bg-[#8B5CF6]/15 border border-[#8B5CF6]/50 text-[#8B5CF6] rounded-lg hover:bg-[#8B5CF6]/25 transition-colors whitespace-nowrap"
            >
              {optimising ? 'Optimising...' : 'POST /api/agi/optimise (100)'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {PRESET_SYMBOLS.map((sym) => (
              <button
                key={sym}
                type="button"
                onClick={() => {
                  setForecastSym(sym);
                  loadForecast(sym, horizon);
                }}
                className={`px-2.5 py-1 text-xs font-mono rounded-md border transition-colors ${
                  forecastSym.toUpperCase() === sym
                    ? 'bg-[#00F0FF]/15 border-[#00F0FF] text-[#00F0FF]'
                    : 'bg-[#050505] border-white/10 text-[#9CA3AF] hover:text-white'
                }`}
              >
                {sym}
              </button>
            ))}
          </div>

          <form onSubmit={runForecast} className="grid grid-cols-3 gap-2">
            <input
              type="text"
              value={forecastSym}
              onChange={(e) => setForecastSym(e.target.value)}
              placeholder="GCU"
              className="px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm font-mono text-[#FFD700]"
            />
            <select
              value={horizon}
              onChange={(e) => {
                const next = Number(e.target.value);
                setHorizon(next);
                loadForecast(forecastSym, next);
              }}
              className="px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm font-mono text-[#F4F4F6]"
            >
              <option value={5}>5 Years</option>
              <option value={10}>10 Years</option>
              <option value={25}>25 Years</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#00F0FF] text-[#050505] rounded-lg hover:bg-[#00F0FF]/90 whitespace-nowrap"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              predictMarket()
            </button>
          </form>

          {forecast && (
            <div className="space-y-3">
              <ForecastChart symbol={forecast.symbol} points={forecast.trajectory} />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                <div className="p-2.5 bg-[#050505] border border-white/10 rounded-lg">
                  <span className="text-[#9CA3AF] block">HORIZON RETURN</span>
                  <span className="text-[#00E5A0] font-semibold tabular-nums">+{forecast.predicted_return_pct}%</span>
                </div>
                <div className="p-2.5 bg-[#050505] border border-white/10 rounded-lg">
                  <span className="text-[#9CA3AF] block">ANNUAL CAGR</span>
                  <span className="text-[#00F0FF] font-semibold tabular-nums">+{forecast.annualized_cagr_pct}%</span>
                </div>
                <div className="p-2.5 bg-[#050505] border border-white/10 rounded-lg">
                  <span className="text-[#9CA3AF] block">SHARPE HARMONY</span>
                  <span className="text-[#FFD700] font-semibold tabular-nums">{forecast.sharpe_harmony}</span>
                </div>
                <div className="p-2.5 bg-[#050505] border border-white/10 rounded-lg">
                  <span className="text-[#9CA3AF] block">AGI SIGNAL</span>
                  <span className="text-[#8B5CF6] font-semibold">{forecast.signal}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#00F0FF]" />
              <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
                Quantum-AI Bridge &amp; PsiWave HYPER
              </h2>
            </div>

            <div className="p-4 bg-[#050505] border border-white/10 rounded-xl space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#00F0FF]">QuantumAIBridge(qubits=1024)</span>
                <button
                  type="button"
                  onClick={generateDemoEntangledKeypair}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#FFD700]/50 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10 whitespace-nowrap"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  Entangle Keypair
                </button>
              </div>
              <p className="font-mono text-xs text-[#D1D5DB] break-all">
                {entangledKey || 'Click to generate an entangled Kyber-1024 public identifier.'}
              </p>
              <p className="font-mono text-[11px] text-[#00E5A0] tabular-nums">
                Bell Inequality Verified · CHSH S = {chshParam} (Tsirelson Quantum Bound ≤ 2.8284)
              </p>
            </div>

            <div className="p-4 bg-[#050505] border border-white/10 rounded-xl space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#8B5CF6]">PsiWave Predictor · HYPER Mode</span>
                <button
                  type="button"
                  onClick={simulatePsiWave}
                  className="px-3 py-1.5 text-xs font-mono border border-[#8B5CF6]/50 text-[#8B5CF6] rounded-lg hover:bg-[#8B5CF6]/10 whitespace-nowrap"
                >
                  Predict Next Tx
                </button>
              </div>
              <p className="font-mono text-xs text-[#00E5A0]">{psiPreview}</p>
            </div>
          </div>

          {/* Autonomous Trading AI Live Arbitrage Scanner */}
          <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#FFD700]" />
                <h3 className="font-display text-base font-semibold text-[#F4F4F6]">
                  Autonomous Trading AI (Live Arbitrage)
                </h3>
              </div>
              <span className="font-mono text-[11px] text-[#00F0FF]">GET /api/market/arbitrage</span>
            </div>

            <div className="space-y-2">
              {arbitrageOps.map((op) => (
                <div
                  key={op.id}
                  className="p-2.5 bg-[#050505] border border-white/10 rounded-lg flex items-center justify-between gap-2 text-xs font-mono"
                >
                  <div className="min-w-0">
                    <p className="text-[#FFD700] font-semibold truncate">{op.route}</p>
                    <p className="text-[11px] text-[#9CA3AF] tabular-nums">
                      Spread {op.spreadBps} bps · +{op.estNetGainPct}% · {op.latencyMs} ms
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCaptureArbitrage(op)}
                    className="px-2.5 py-1.5 bg-[#00E5A0]/15 border border-[#00E5A0]/45 text-[#00E5A0] rounded hover:bg-[#00E5A0]/25 whitespace-nowrap shrink-0"
                  >
                    Simulate
                  </button>
                </div>
              ))}
            </div>

            {arbExecutedMsg && (
              <p className="p-2.5 bg-[#050505] border border-[#00E5A0]/40 rounded-lg font-mono text-[11px] text-[#00E5A0]">
                {arbExecutedMsg}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 12-Layer Neural Consensus & MorphicField Chain Round Visualizer */}
      <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
              12-Layer Neural Consensus &amp; MorphicField Round #{consensusRound.toLocaleString('en-US')}
            </h2>
            <p className="text-xs text-[#9CA3AF] font-mono tabular-nums">
              16 Attention Heads · Quorum Threshold 67.0% · Reached 100.0% agreement in {consensusRoundMs} ms (0.000 kWh waste)
            </p>
          </div>
          <button
            type="button"
            onClick={runConsensusRound}
            className="px-3 py-1.5 text-xs font-mono bg-[#00E5A0]/15 border border-[#00E5A0]/50 text-[#00E5A0] rounded-lg hover:bg-[#00E5A0]/25 whitespace-nowrap"
          >
            Execute Consensus Round
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-mono text-xs">
          {CONSENSUS_CLUSTERS.map((cl) => (
            <div key={cl.cluster} className="p-3 bg-[#050505] border border-white/10 rounded-lg space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[#F4F4F6] font-sans font-medium">{cl.cluster}</span>
                <span className="inline-flex items-center gap-1 text-[#00E5A0]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {cl.vote}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#9CA3AF] tabular-nums">
                <span>Weight {cl.weightPct}%</span>
                <span>Attention {cl.attentionConfidence}%</span>
                <span className="text-[#00F0FF]">{cl.latencyMs} ms</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl">
        <div className="flex items-center gap-2 mb-4">
          <Network className="w-4 h-4 text-[#FFD700]" />
          <h3 className="font-display text-base font-semibold text-[#F4F4F6]">
            Core Intelligence &amp; Autonomous Trading Engines
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {[
            { name: 'AGI Nexus Engine', desc: 'Recursive self-optimization with consciousnessLevel=9.9.' },
            { name: 'Singularity Mirror', desc: 'ASI market trajectory simulation across 1,000 Galactic Currencies.' },
            { name: 'PsiWave Predictor', desc: 'HYPER Mode precognitive transaction routing before broadcast.' },
            { name: 'EternalEcho AGI', desc: 'Self-fulfilling liquidity balancing for village & star coins.' },
            { name: 'Autonomous Trading AI', desc: 'Self-optimizing cross-galaxy DEX with predictive market intelligence.' },
            { name: 'Quantum-AI Bridge', desc: '1,024-qubit Bell-state verification at light speed.' },
            { name: 'Neural Consensus', desc: '100M Galactic Citizens reach agreement without energy-wasting PoW/PoS.' },
            { name: 'MorphicField Chain', desc: 'Resonant morphogenetic field consensus across regional mesh nodes.' },
          ].map((m) => (
            <div key={m.name} className="p-3 bg-[#050505] border border-white/10 rounded-lg space-y-1">
              <p className="font-mono font-semibold text-[#00F0FF]">{m.name}</p>
              <p className="text-[#9CA3AF] leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
