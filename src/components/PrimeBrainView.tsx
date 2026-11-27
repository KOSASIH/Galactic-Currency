import React, { useEffect, useState } from 'react';
import { Brain, Cpu, KeyRound, Network, ShieldAlert, TrendingUp } from 'lucide-react';

interface ForecastResult {
  symbol: string;
  horizon_years: number;
  predicted_return_pct: number;
  confidence: number;
  signal: string;
  powered_by: string;
  key_drivers: string[];
}

export const PrimeBrainView: React.FC = () => {
  const [consciousness, setConsciousness] = useState(9.9);
  const [iq, setIq] = useState(10000);
  const [iterations, setIterations] = useState(1000000);
  const [qubits, setQubits] = useState(1024);
  const [validators, setValidators] = useState(100000000);

  const [forecastSym, setForecastSym] = useState('GCU');
  const [horizon, setHorizon] = useState(10);
  const [forecast, setForecast] = useState<ForecastResult | null>(null);
  const [entangledKey, setEntangledKey] = useState<string | null>(null);
  const [psiPreview, setPsiPreview] = useState<string>(
    'PsiWave HYPER predicted next village remittance: Cijoho 001 → Bandung · 0.8 ms finality · 99.94% confidence'
  );

  useEffect(() => {
    Promise.all([
      fetch('/api/agi/status').then((r) => r.json()),
      fetch('/api/quantum/status').then((r) => r.json()),
      fetch('/api/consensus/status').then((r) => r.json()),
      fetch('/api/market/forecast?symbol=GCU&horizon=10').then((r) => r.json()),
    ])
      .then(([agi, quantum, consensus, fc]) => {
        if (agi.consciousness_level) setConsciousness(agi.consciousness_level);
        if (agi.intelligence_quotient) setIq(agi.intelligence_quotient);
        if (agi.self_iterations) setIterations(agi.self_iterations);
        if (quantum.qubits) setQubits(quantum.qubits);
        if (consensus.active_validators) setValidators(consensus.active_validators);
        if (fc.symbol) setForecast(fc);
      })
      .catch(() => {});
  }, []);

  const runSelfOptimise = () => {
    setIterations((prev) => prev + 100);
    setIq((prev) => Number((prev * 1.005).toFixed(2)));
    setConsciousness((prev) => Math.min(10.0, Number((prev + 0.01).toFixed(2))));
  };

  const runForecast = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/market/forecast?symbol=${encodeURIComponent(forecastSym)}&horizon=${horizon}`);
    const data = await res.json();
    setForecast(data);
  };

  const generateDemoEntangledKeypair = () => {
    const randHex = Array.from({ length: 16 }, () =>
      Math.floor(Math.random() * 256)
        .toString(16)
        .padStart(2, '0')
    ).join('');
    setEntangledKey(`SIM-KYBER1024-BELL|Phi+>-${randHex.toUpperCase()}`);
  };

  const simulatePsiWave = () => {
    const routes = [
      'Cijoho 001 → Kuningan Hub · 2.5 GCU · 0.6 ms · 99.98% precognition',
      'Tani Langit Tower #412 → Solar Energy Credit · 14.0 kWh · 0.7 ms',
      'WARIS Child Vault → 10-Year Temporal Lock Verified · 0.5 ms',
    ];
    setPsiPreview(routes[Math.floor(Math.random() * routes.length)]);
  };

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 bg-[#0B0C10] border border-[#8B5CF6]/40 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#8B5CF6]">02 · GALACTIC BRAIN — AGI NEXUS &amp; QUANTUM INTELLIGENCE</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F6]">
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
            <p className="text-[#9CA3AF]">Human-First Ethical Alignment</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-[#0B0C10] border border-white/10 rounded-xl space-y-1">
          <p className="font-mono text-xs text-[#9CA3AF]">CONSCIOUSNESS LEVEL</p>
          <p className="font-mono text-2xl font-semibold text-[#8B5CF6] tabular-nums">{consciousness} / 10.0</p>
          <p className="text-xs text-[#9CA3AF]">AGI Nexus Engine</p>
        </div>
        <div className="p-4 bg-[#0B0C10] border border-white/10 rounded-xl space-y-1">
          <p className="font-mono text-xs text-[#9CA3AF]">INTELLIGENCE QUOTIENT</p>
          <p className="font-mono text-2xl font-semibold text-[#00F0FF] tabular-nums">{iq.toLocaleString('en-US')}</p>
          <p className="text-xs text-[#9CA3AF] tabular-nums">{iterations.toLocaleString('en-US')} self-iterations</p>
        </div>
        <div className="p-4 bg-[#0B0C10] border border-white/10 rounded-xl space-y-1">
          <p className="font-mono text-xs text-[#9CA3AF]">QUANTUM-AI BRIDGE</p>
          <p className="font-mono text-2xl font-semibold text-[#FFD700] tabular-nums">{qubits} Qubits</p>
          <p className="text-xs text-[#9CA3AF]">Fidelity 99.99% · |Phi+&gt;</p>
        </div>
        <div className="p-4 bg-[#0B0C10] border border-white/10 rounded-xl space-y-1">
          <p className="font-mono text-xs text-[#9CA3AF]">NEURAL CONSENSUS</p>
          <p className="font-mono text-2xl font-semibold text-[#00E5A0] tabular-nums">
            {(validators / 1e6).toFixed(0)}M Citizens
          </p>
          <p className="text-xs text-[#9CA3AF]">Zero PoW/PoS · Agree Without Fighting</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-[#8B5CF6]" />
              <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
                AGI Nexus &amp; Singularity Mirror
              </h2>
            </div>
            <button
              type="button"
              onClick={runSelfOptimise}
              className="px-3 py-1.5 text-xs font-mono bg-[#8B5CF6]/15 border border-[#8B5CF6]/50 text-[#8B5CF6] rounded-lg hover:bg-[#8B5CF6]/25 transition-colors whitespace-nowrap"
            >
              selfOptimise(100)
            </button>
          </div>

          <form onSubmit={runForecast} className="grid grid-cols-3 gap-2">
            <input
              type="text"
              value={forecastSym}
              onChange={(e) => setForecastSym(e.target.value)}
              placeholder="GCU"
              className="px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm font-mono text-[#FFD700]"
            />
            <input
              type="number"
              min={1}
              max={100}
              value={horizon}
              onChange={(e) => setHorizon(Number(e.target.value))}
              className="px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm font-mono text-[#F4F4F6]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#00F0FF] text-[#050505] rounded-lg hover:bg-[#00F0FF]/90 whitespace-nowrap"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              predictMarket()
            </button>
          </form>

          {forecast && (
            <div className="p-4 bg-[#050505] border border-white/10 rounded-xl space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between">
                <span className="text-[#FFD700]">
                  {forecast.symbol} · {forecast.horizon_years}Y Horizon
                </span>
                <span className="text-[#00E5A0] font-semibold">
                  +{forecast.predicted_return_pct}% · {forecast.signal}
                </span>
              </div>
              <ul className="space-y-1 text-[#9CA3AF] font-sans">
                {forecast.key_drivers.map((d) => (
                  <li key={d}>· {d}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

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
                generateEntangledKeypair()
              </button>
            </div>
            <p className="font-mono text-xs text-[#D1D5DB] break-all">
              {entangledKey || 'Click to simulate a safe demo entangled public identifier (no private keys stored).'}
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
