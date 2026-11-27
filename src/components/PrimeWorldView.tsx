import React, { useState } from 'react';
import { Globe, Sprout, Sun, Zap } from 'lucide-react';

interface PrimeWorldViewProps {
  citizensOnline: number;
  berasKg: number;
  solarKwh: number;
  onHarvestTower: (clusterName: string, berasGain: number, kwhGain: number) => void;
}

interface TowerNode {
  id: string;
  name: string;
  region: string;
  x: number;
  y: number;
  towers: number;
  riceKg: number;
  kwh: number;
  moisturePct: number;
  solarIrradiancePct: number;
  status: string;
}

const WORLD_NODES: TowerNode[] = [
  { id: 'CIJOHO-001', name: 'CIJOHO 001 (Genesis Node)', region: 'Kuningan, West Java, Indonesia', x: 76, y: 58, towers: 108, riceKg: 5400, kwh: 14264, moisturePct: 78, solarIrradiancePct: 94, status: 'NODE 001 ACTIVE' },
  { id: 'NUSANTARA', name: 'Nusantara Agro-Mesh', region: 'Indonesian Archipelago', x: 79, y: 63, towers: 242, riceKg: 12100, kwh: 31962, moisturePct: 81, solarIrradiancePct: 91, status: 'SYNCED' },
  { id: 'TOKYO-ORBIT', name: 'East Asia Vertical Grid', region: 'Pacific Rim', x: 84, y: 38, towers: 180, riceKg: 9000, kwh: 23773, moisturePct: 74, solarIrradiancePct: 86, status: 'SYNCED' },
  { id: 'EURASIA', name: 'Eurasian Hydro-Solar Ring', region: 'Europe & Central Asia', x: 52, y: 32, towers: 190, riceKg: 9500, kwh: 25094, moisturePct: 76, solarIrradiancePct: 82, status: 'SYNCED' },
  { id: 'AFRICA-SAHEL', name: 'Sahel Green Tower Belt', region: 'Africa', x: 53, y: 56, towers: 150, riceKg: 7500, kwh: 19811, moisturePct: 69, solarIrradiancePct: 98, status: 'SYNCED' },
  { id: 'AMERICAS', name: 'Andes-Prairie Solar Spine', region: 'Americas', x: 25, y: 50, towers: 130, riceKg: 6500, kwh: 17171, moisturePct: 75, solarIrradiancePct: 89, status: 'SYNCED' },
];

export const PrimeWorldView: React.FC<PrimeWorldViewProps> = ({
  citizensOnline,
  berasKg,
  solarKwh,
  onHarvestTower,
}) => {
  const [selectedNode, setSelectedNode] = useState<TowerNode>(WORLD_NODES[0]);
  const [voidTimeLatency, setVoidTimeLatency] = useState<number>(0.42);
  const [particleBurstCount, setParticleBurstCount] = useState<number>(1000000);
  const [harvestLog, setHarvestLog] = useState<string>('');

  const triggerVoidTimeTest = () => {
    const latency = Number((0.18 + Math.random() * 0.45).toFixed(2));
    setVoidTimeLatency(latency);
    setParticleBurstCount((prev) => prev + 12500);
  };

  const handleHarvestClick = () => {
    const berasGain = Math.round(selectedNode.towers * 0.5);
    const kwhGain = Math.round(selectedNode.towers * 1.25);
    onHarvestTower(selectedNode.name, berasGain, kwhGain);
    setHarvestLog(
      `Harvested +${berasGain} kg BERAS & +${kwhGain} kWh SOLAR from ${selectedNode.id} → Credited to Citizen Vault.`
    );
  };

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 bg-[#0B0C10] border border-[#00E5A0]/30 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#00E5A0]">03 · GALACTIC WORLD — TANI LANGIT + ECOLOGY</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F6] text-balance">
            1,000 Tani Langit Towers · Vertical Farm + Solar + GCU Node
          </h1>
          <p className="text-sm text-[#9CA3AF]">
            Originating in Cijoho 001 and expanding across Earth &amp; Star Civilizations.
          </p>
        </div>
        <div className="text-left lg:text-right font-mono">
          <p className="text-xs text-[#9CA3AF]">GALACTIC CITIZENS ONLINE</p>
          <p className="text-2xl font-semibold text-[#00F0FF] tabular-nums">
            {citizensOnline.toLocaleString('en-US')}
          </p>
          <p className="text-xs text-[#00E5A0]">Satellite + Mesh Verified</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-[#00E5A0]">
            <span className="font-mono text-xs text-[#9CA3AF]">TANI LANGIT TOWERS</span>
            <Sprout className="w-4 h-4" />
          </div>
          <p className="font-mono text-3xl font-semibold text-[#F4F4F6] tabular-nums">1,000 Towers</p>
          <p className="text-xs text-[#9CA3AF]">Each tower = Vertical Farm + Solar + GCU Consensus Node</p>
        </div>
        <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-[#FFD700]">
            <span className="font-mono text-xs text-[#9CA3AF]">ELEMENT RICE HARVEST</span>
            <Globe className="w-4 h-4" />
          </div>
          <p className="font-mono text-3xl font-semibold text-[#FFD700] tabular-nums">
            {berasKg.toLocaleString('en-US')} kg
          </p>
          <p className="text-xs text-[#9CA3AF]">TANI LANGIT Rice = Element Token (BERAS)</p>
        </div>
        <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-1">
          <div className="flex items-center justify-between text-[#00F0FF]">
            <span className="font-mono text-xs text-[#9CA3AF]">SOLAR &amp; HARVESTED POWER</span>
            <Sun className="w-4 h-4" />
          </div>
          <p className="font-mono text-3xl font-semibold text-[#00F0FF] tabular-nums">
            {solarKwh.toLocaleString('en-US')} kWh
          </p>
          <p className="text-xs text-[#9CA3AF]">Backed by FluxEnergy Harvester</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
              CIJOHO 001 → World Mesh &amp; Tower Atlas
            </h2>
            <span className="font-mono text-xs text-[#00E5A0]">Click any cluster to inspect &amp; harvest</span>
          </div>

          <div className="relative bg-[#050505] border border-white/10 rounded-xl overflow-hidden">
            <svg viewBox="0 0 100 72" className="w-full h-auto block" role="img" aria-label="Cijoho 001 to World Tower Map">
              {[18, 36, 54].map((y) => (
                <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />
              ))}
              {[20, 40, 60, 80].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="72" stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" />
              ))}
              <path
                d="M 10 18 L 32 16 L 34 32 L 26 42 L 32 58 L 23 66 L 18 52 L 12 36 Z"
                fill="#11161F"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="0.4"
              />
              <path
                d="M 42 16 L 66 15 L 88 22 L 86 42 L 74 48 L 62 42 L 58 58 L 48 62 L 42 45 Z"
                fill="#11161F"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="0.4"
              />
              <path
                d="M 70 55 L 85 56 L 87 62 L 71 61 Z"
                fill="#00E5A0"
                fillOpacity="0.18"
                stroke="#00E5A0"
                strokeOpacity="0.5"
                strokeWidth="0.4"
              />

              {WORLD_NODES.slice(1).map((n) => (
                <line
                  key={n.id}
                  x1={WORLD_NODES[0].x}
                  y1={WORLD_NODES[0].y}
                  x2={n.x}
                  y2={n.y}
                  stroke="#00F0FF"
                  strokeOpacity="0.4"
                  strokeWidth="0.45"
                  strokeDasharray="1.4 1"
                />
              ))}

              {WORLD_NODES.map((node) => {
                const isSelected = selectedNode.id === node.id;
                const isGenesis = node.id === 'CIJOHO-001';
                return (
                  <g key={node.id} onClick={() => setSelectedNode(node)} className="cursor-pointer">
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 4.1 : 2.5}
                      fill={isGenesis ? '#FFD700' : '#00E5A0'}
                      fillOpacity={isSelected ? 0.35 : 0.22}
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isGenesis ? 1.8 : 1.35}
                      fill={isGenesis ? '#FFD700' : '#00F0FF'}
                      stroke="#050505"
                      strokeWidth="0.4"
                    />
                    <text
                      x={node.x}
                      y={node.y - 3.1}
                      textAnchor="middle"
                      fill={isGenesis ? '#FFD700' : '#D1D5DB'}
                      fontSize="2.4"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 bg-[#0B0C10] border border-[#FFD700]/30 rounded-xl space-y-3">
            <p className="font-mono text-xs text-[#FFD700]">{selectedNode.status}</p>
            <h3 className="font-display text-lg font-semibold text-[#F4F4F6]">{selectedNode.name}</h3>
            <p className="text-xs text-[#9CA3AF]">{selectedNode.region}</p>
            <div className="pt-2 border-t border-white/10 space-y-2 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-[#9CA3AF]">Active Towers</span>
                <span className="text-[#F4F4F6] tabular-nums">{selectedNode.towers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9CA3AF]">Rice Output</span>
                <span className="text-[#FFD700] tabular-nums">{selectedNode.riceKg.toLocaleString('en-US')} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9CA3AF]">Solar Power</span>
                <span className="text-[#00F0FF] tabular-nums">{selectedNode.kwh.toLocaleString('en-US')} kWh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9CA3AF]">Soil Moisture · Irradiance</span>
                <span className="text-[#00E5A0] tabular-nums">
                  {selectedNode.moisturePct}% · {selectedNode.solarIrradiancePct}%
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleHarvestClick}
              className="w-full px-3 py-2 text-xs font-semibold bg-[#00E5A0] text-[#050505] rounded-lg hover:bg-[#00E5A0]/90 transition-colors"
            >
              Harvest &amp; Mint BERAS + SOLAR Tokens
            </button>
            {harvestLog && (
              <p className="p-2.5 bg-[#050505] border border-[#00E5A0]/35 rounded-lg font-mono text-[11px] text-[#00E5A0]">
                {harvestLog}
              </p>
            )}
          </div>

          <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#00F0FF]">VOIDTIME &amp; OMNIPARTICLE</span>
              <Zap className="w-4 h-4 text-[#FFD700]" />
            </div>
            <p className="text-xs text-[#D1D5DB] leading-relaxed">
              FluxEnergy Harvester + OmniParticle Accelerator + VoidTime Compute: transaction finishes before you blink.
            </p>
            <div className="p-3 bg-[#050505] border border-white/10 rounded-lg font-mono text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-[#9CA3AF]">Finality Latency</span>
                <span className="text-[#00E5A0] tabular-nums">{voidTimeLatency} ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9CA3AF]">Parallel TPS</span>
                <span className="text-[#00F0FF] tabular-nums">{particleBurstCount.toLocaleString('en-US')}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={triggerVoidTimeTest}
              className="w-full px-3 py-2 text-xs font-semibold bg-[#00F0FF]/15 border border-[#00F0FF]/50 text-[#00F0FF] rounded-lg hover:bg-[#00F0FF]/25 transition-colors"
            >
              Benchmark VoidTime Finality
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
