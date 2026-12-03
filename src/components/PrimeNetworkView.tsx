import React, { useEffect, useState } from 'react';
import { Activity, Radio, RotateCcw, Satellite, Server } from 'lucide-react';
import { HarmonyRadar } from './HarmonyRadar.tsx';
import type { HarmonyAxes } from '../lib/types.ts';
import type { TranslationBundle } from '../lib/i18n.ts';

interface PrimeNetworkViewProps {
  t: TranslationBundle;
  harmonyAxes: HarmonyAxes;
  onUpdateAxis: (key: keyof HarmonyAxes, value: number) => void;
  onApplyHarmonyPreset: (axes: HarmonyAxes) => void;
  onResetHarmony: () => void;
}

const API_ENDPOINTS = [
  '/api',
  '/api/currencies',
  '/api/agi/status',
  '/api/agi/optimise',
  '/api/quantum/status',
  '/api/quantum/verify',
  '/api/consensus/status',
  '/api/market/forecast?symbol=GCU',
  '/api/market/live',
  '/api/market/live?symbol=GCU',
  '/api/market/arbitrage',
  '/api/blockchain/status',
  '/api/tx/send',
  '/api/aegis/audit',
  '/api/chronicles',
  '/api/health',
];

const HARMONY_PRESETS: Array<{ name: string; axes: HarmonyAxes }> = [
  {
    name: 'Nominal 94.2%',
    axes: { economy: 96, brain: 98, ecology: 94, heart: 88, law: 97, soul: 93, network: 93 },
  },
  {
    name: 'Solar Surge',
    axes: { economy: 99, brain: 96, ecology: 100, heart: 92, law: 95, soul: 96, network: 98 },
  },
  {
    name: 'Stress Drill (<60%)',
    axes: { economy: 84, brain: 91, ecology: 52, heart: 68, law: 95, soul: 82, network: 56 },
  },
];

export const PrimeNetworkView: React.FC<PrimeNetworkViewProps> = ({
  t,
  harmonyAxes,
  onUpdateAxis,
  onApplyHarmonyPreset,
  onResetHarmony,
}) => {
  const [selectedEndpoint, setSelectedEndpoint] = useState('/api/health');
  const [endpointResponse, setEndpointResponse] = useState<string>('Loading...');
  const [entanglerSeed, setEntanglerSeed] = useState('GCU-ENTANGLER-NODE001-CIJOHO');

  const fetchEndpoint = async (ep: string) => {
    setSelectedEndpoint(ep);
    setEndpointResponse('Querying ' + ep + ' ...');
    try {
      const res = await fetch(ep);
      const data = await res.json();
      setEndpointResponse(JSON.stringify(data, null, 2));
    } catch (err) {
      setEndpointResponse(`Error querying ${ep}: ${String(err)}`);
    }
  };

  useEffect(() => {
    fetchEndpoint('/api/health');
  }, []);

  const rotateEntangler = () => {
    const token = Math.random().toString(36).slice(2, 10).toUpperCase();
    setEntanglerSeed(`GCU-ENTANGLER-${token}-KYBER1024`);
  };

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 bg-[#0B0C10] border border-[#00F0FF]/35 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#00F0FF]">07 · GALACTIC NETWORK — MESH + SATELLITE + MULTIVERSE</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F6] text-balance">
            P2P · RPC · NeuroQuantum Entangler · Civilization Harmony Radar
          </h1>
          <p className="text-sm text-[#9CA3AF]">
            Low-bandwidth resilient from Cijoho mobile devices to orbital satellite relays.
          </p>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs px-4 py-2.5 bg-[#050505] border border-[#00E5A0]/40 rounded-xl shrink-0">
          <Satellite className="w-4 h-4 text-[#00E5A0]" />
          <span className="text-[#00E5A0]">MESH + SATELLITE ONLINE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
              {t.liveCards.harmonyRadar} (7-Axis Interactive Monitor)
            </h2>
            <div className="flex flex-wrap items-center gap-1.5">
              {HARMONY_PRESETS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => onApplyHarmonyPreset(p.axes)}
                  className="px-2.5 py-1 text-[11px] font-mono border border-white/15 rounded-md text-[#D1D5DB] hover:border-[#00F0FF]"
                >
                  {p.name}
                </button>
              ))}
              <button
                type="button"
                onClick={onResetHarmony}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono border border-white/15 rounded-md text-[#00E5A0] hover:border-[#00E5A0]"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>
          </div>

          <p className="text-xs text-[#9CA3AF]">
            All 7 Galactic Layers must stay balanced. Drop any axis below 60% or click Stress Drill to observe the Harmony Radar alert transition to red.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <HarmonyRadar
              axes={harmonyAxes}
              nominalLabel={t.liveCards.harmonyNominal}
              alertLabel={t.liveCards.harmonyAlert}
            />
            <div className="space-y-2.5">
              {(Object.keys(harmonyAxes) as Array<keyof HarmonyAxes>).map((key) => {
                const val = harmonyAxes[key];
                return (
                  <div key={key} className="space-y-1">
                    <div className="flex justify-between font-mono text-xs">
                      <span className="uppercase text-[#D1D5DB]">{key}</span>
                      <span className={`tabular-nums ${val < 60 ? 'text-[#FF2D55] font-semibold' : 'text-[#00F0FF]'}`}>
                        {val}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={100}
                      value={val}
                      onChange={(e) => onUpdateAxis(key, Number(e.target.value))}
                      className="w-full accent-[#00F0FF]"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-3">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-[#00E5A0]" />
              <h3 className="font-display text-base font-semibold text-[#F4F4F6]">
                P2P, RPC &amp; Orbital Mesh Relays
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-3 bg-[#050505] border border-white/10 rounded-lg">
                <p className="text-[#9CA3AF]">P2P PEERS</p>
                <p className="text-lg text-[#00E5A0] tabular-nums">128,490</p>
              </div>
              <div className="p-3 bg-[#050505] border border-white/10 rounded-lg">
                <p className="text-[#9CA3AF]">RPC FINALITY</p>
                <p className="text-lg text-[#00F0FF] tabular-nums">0.8 ms</p>
              </div>
              <div className="p-3 bg-[#050505] border border-white/10 rounded-lg">
                <p className="text-[#9CA3AF]">CIJOHO MESH</p>
                <p className="text-sm text-[#FFD700]">2G/3G Resilient</p>
              </div>
              <div className="p-3 bg-[#050505] border border-white/10 rounded-lg">
                <p className="text-[#9CA3AF]">MULTIVERSE</p>
                <p className="text-sm text-[#8B5CF6]">EternalForge Ready</p>
              </div>
            </div>
          </div>

          <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#FFD700]" />
                <h3 className="font-display text-base font-semibold text-[#F4F4F6]">
                  NeuroQuantum Entangler Wallet
                </h3>
              </div>
              <button
                type="button"
                onClick={rotateEntangler}
                className="px-2.5 py-1 text-xs font-mono border border-[#FFD700]/40 text-[#FFD700] rounded-lg hover:bg-[#FFD700]/10"
              >
                Rotate Pair
              </button>
            </div>
            <p className="font-mono text-xs text-[#00F0FF] break-all p-3 bg-[#050505] border border-white/10 rounded-lg">
              {entanglerSeed}
            </p>
            <p className="text-xs text-[#9CA3AF]">
              Demo / simulation identifier only. No private keys or secret phrases ever stored.
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-[#00F0FF]" />
          <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
            Live Serverless API Inspector (GET /api/*)
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {API_ENDPOINTS.map((ep) => (
            <button
              key={ep}
              type="button"
              onClick={() => fetchEndpoint(ep)}
              className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-colors whitespace-nowrap ${
                selectedEndpoint === ep
                  ? 'bg-[#00F0FF]/15 border-[#00F0FF] text-[#00F0FF]'
                  : 'bg-[#050505] border-white/10 text-[#D1D5DB] hover:border-white/25'
              }`}
            >
              GET {ep}
            </button>
          ))}
        </div>

        <pre className="p-4 bg-[#050505] border border-white/10 rounded-xl font-mono text-xs text-[#00E5A0] overflow-x-auto max-h-72">
          {endpointResponse}
        </pre>
      </div>
    </div>
  );
};
