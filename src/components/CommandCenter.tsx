import React from 'react';
import { ArrowRight, GitBranch, Heart, ShieldCheck, Sparkles, Sprout, Users } from 'lucide-react';
import { HarmonyRadar } from './HarmonyRadar.tsx';
import { Logo } from './Logo.tsx';
import type { HarmonyAxes, LayerId, Role } from '../lib/types.ts';
import type { TranslationBundle } from '../lib/i18n.ts';

interface CommandCenterProps {
  t: TranslationBundle;
  role: Role;
  gcuBalance: number;
  holdings?: Record<string, number>;
  galacticScore: number;
  heartScore: number;
  familySafe: boolean;
  citizensOnline: number;
  harmonyAxes: HarmonyAxes;
  onNavigate: (layer: LayerId) => void;
  onOpenSendGcu: () => void;
  onReplayGenesis: () => void;
}

const FULL_TURN = 6.283185307179586;
const QUARTER_TURN = 1.5707963267948966;

const ROADMAP = [
  {
    phase: 'Ignition',
    timeline: 'Q1 2025',
    state: 'DONE',
    milestone: 'Base blockchain + 50 AGI agents',
    color: 'text-[#00E5A0] border-[#00E5A0]/40',
  },
  {
    phase: 'ForgeFire',
    timeline: 'Q2 2025',
    state: 'DONE',
    milestone: '200 AGI agents + Multi-Civilization GCU integration',
    color: 'text-[#00E5A0] border-[#00E5A0]/40',
  },
  {
    phase: 'NovaBlast',
    timeline: 'Q3-Q4 2025',
    state: 'DONE',
    milestone: '1,000 currencies + $ANF mainnet',
    color: 'text-[#00E5A0] border-[#00E5A0]/40',
  },
  {
    phase: 'Singularity',
    timeline: 'Q1-Q2 2026',
    state: 'ACTIVE',
    milestone: 'Full AGI autonomy + Vercel deployment',
    color: 'text-[#8B5CF6] border-[#8B5CF6]/50',
  },
  {
    phase: 'EternalForge',
    timeline: '2026+',
    state: 'ETERNAL',
    milestone: 'Self-forging tech + multiverse expansion',
    color: 'text-[#FFD700] border-[#FFD700]/60',
  },
];

export const CommandCenter: React.FC<CommandCenterProps> = ({
  t,
  role,
  gcuBalance,
  holdings,
  galacticScore,
  heartScore,
  familySafe,
  citizensOnline,
  harmonyAxes,
  onNavigate,
  onOpenSendGcu,
  onReplayGenesis,
}) => {
  const activeAssetCount = holdings
    ? Object.values(holdings).filter((v) => v > 0).length
    : 1;
  const circleHearts = Array.from({ length: 10 }, (_, i) => {
    const angle = (FULL_TURN * i) / 10 - QUARTER_TURN;
    return {
      x: 52 + Math.cos(angle) * 34,
      y: 52 + Math.sin(angle) * 34,
      active: i < 9,
    };
  });

  return (
    <div className="space-y-8">
      {/* Hero Section: Welcome Headline + New Galactic Logo & World Tree */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-center bg-[#0B0C10] border border-white/10 rounded-2xl p-5 sm:p-8">
        <div className="xl:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#9CA3AF]">
            <span className="text-[#FFD700]">GALACTIC-CURRENCY (GCU)</span>
            <span aria-hidden="true">·</span>
            <span>AetherNova Forge · OmniGenesis AI</span>
            <span aria-hidden="true">·</span>
            <span>KOSASIH · Node 001 Cijoho</span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#F4F4F6] leading-tight text-balance">
            {t.welcomeHeadline}
          </h1>

          <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed max-w-2xl">
            {t.supremePrinciple}
          </p>

          <div className="p-4 bg-[#050505] border border-white/10 rounded-xl space-y-1">
            <p className="font-mono text-xs text-[#00F0FF]">
              {t.roleLabel}: {t.roles[role].label.toUpperCase()}
            </p>
            <p className="text-sm text-[#D1D5DB]">{t.roles[role].focus}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenSendGcu}
              className="px-5 py-2.5 text-sm font-semibold bg-[#FFD700] text-[#050505] rounded-lg hover:bg-[#FFD700]/90 transition-colors whitespace-nowrap shrink-0"
            >
              {t.sendGcuBtn} (0.1 GCU · 1s)
            </button>
            <button
              type="button"
              onClick={() => onNavigate('money')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#101218] text-[#F4F4F6] border border-white/15 rounded-lg hover:border-[#00F0FF]/50 transition-colors whitespace-nowrap shrink-0"
            >
              01. {t.layers.money.title}
              <ArrowRight className="w-4 h-4 text-[#00F0FF]" />
            </button>
            <button
              type="button"
              onClick={onReplayGenesis}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#9CA3AF] border border-white/10 rounded-lg hover:text-[#FFD700] hover:border-[#FFD700]/40 transition-colors whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              {t.replayGenesisBtn}
            </button>
          </div>
        </div>

        <div className="xl:col-span-5 flex flex-col items-center justify-center">
          <Logo showTree />
          <p className="font-mono text-[11px] text-[#9CA3AF] text-center mt-1">
            Crescent Moon · 8-Point Nova Star · 3-Planet Orbit · Golden-Root Cosmic Tree
          </p>
        </div>
      </section>

      {/* 5 Stats Cards in Row */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => onNavigate('money')}
          className="text-left p-4 bg-[#0B0C10] border border-white/10 hover:border-[#FFD700]/50 rounded-xl transition-colors"
        >
          <p className="text-xs font-mono text-[#9CA3AF]">{t.stats.yourGcu}</p>
          <p className="mt-1.5 font-mono text-xl sm:text-2xl font-semibold text-[#FFD700] tabular-nums">
            {gcuBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="mt-1 text-xs text-[#9CA3AF]">{activeAssetCount} Galactic Vault Assets</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('money')}
          className="text-left p-4 bg-[#0B0C10] border border-white/10 hover:border-[#00F0FF]/50 rounded-xl transition-colors"
        >
          <p className="text-xs font-mono text-[#9CA3AF]">{t.stats.galacticScore}</p>
          <p className="mt-1.5 font-mono text-xl sm:text-2xl font-semibold text-[#00F0FF] tabular-nums">
            {galacticScore.toLocaleString('en-US')}
          </p>
          <p className="mt-1 text-xs text-[#9CA3AF]">Galactic Bank Trust</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('heart')}
          className="text-left p-4 bg-[#0B0C10] border border-white/10 hover:border-[#FF2D55]/50 rounded-xl transition-colors"
        >
          <p className="text-xs font-mono text-[#9CA3AF]">{t.stats.heart}</p>
          <p className="mt-1.5 font-mono text-xl sm:text-2xl font-semibold text-[#FF2D55] tabular-nums">
            {t.stats.heartState} ({heartScore}/100)
          </p>
          <p className="mt-1 text-xs text-[#9CA3AF]">QALB Resonance</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('heart')}
          className="text-left p-4 bg-[#0B0C10] border border-white/10 hover:border-[#00E5A0]/50 rounded-xl transition-colors"
        >
          <p className="text-xs font-mono text-[#9CA3AF]">{t.stats.family}</p>
          <p className="mt-1.5 font-mono text-xl sm:text-2xl font-semibold text-[#00E5A0]">
            {familySafe ? t.stats.familyState : 'Check Needed'}
          </p>
          <p className="mt-1 text-xs text-[#9CA3AF]">WARIS · Cijoho 001</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('soul')}
          className="col-span-2 sm:col-span-1 text-left p-4 bg-[#0B0C10] border border-white/10 hover:border-[#8B5CF6]/50 rounded-xl transition-colors"
        >
          <p className="text-xs font-mono text-[#9CA3AF]">{t.stats.civilization}</p>
          <p className="mt-1.5 font-mono text-xl sm:text-2xl font-semibold text-[#8B5CF6]">
            {t.stats.civilizationState}
          </p>
          <p className="mt-1 text-xs text-[#9CA3AF]">AKASHA Eternal</p>
        </button>
      </section>

      {/* Live Cards (2x2 Grid) + Civilization Harmony Radar */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('network')}
            className="text-left p-5 bg-[#0B0C10] border border-white/10 hover:border-[#00F0FF]/40 rounded-xl transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#9CA3AF]">{t.liveCards.citizensOnline}</span>
              <Users className="w-4 h-4 text-[#00F0FF]" />
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#F4F4F6] tabular-nums">
                {citizensOnline.toLocaleString('en-US')}
              </p>
              <p className="mt-1 text-xs text-[#00E5A0]">{t.liveCards.citizensSub}</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('world')}
            className="text-left p-5 bg-[#0B0C10] border border-white/10 hover:border-[#00E5A0]/40 rounded-xl transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#9CA3AF]">{t.liveCards.towersActive}</span>
              <Sprout className="w-4 h-4 text-[#00E5A0]" />
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#F4F4F6] tabular-nums">
                1,000
              </p>
              <p className="mt-1 text-xs text-[#00E5A0] font-mono tabular-nums">{t.liveCards.towersSub}</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('heart')}
            className="text-left p-5 bg-[#0B0C10] border border-white/10 hover:border-[#FF2D55]/40 rounded-xl transition-colors flex items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#9CA3AF] block">{t.liveCards.worldHeart}</span>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#F4F4F6] tabular-nums">
                88/100
              </p>
              <p className="text-xs text-[#FF2D55]">{t.liveCards.worldHeartSub}</p>
            </div>
            <svg viewBox="0 0 104 104" className="w-20 h-20 shrink-0" aria-label="10 hearts in circle">
              <circle cx="52" cy="52" r="34" fill="none" stroke="rgba(255,45,85,0.22)" strokeWidth="1" />
              {circleHearts.map((pt, idx) => (
                <g key={idx} transform={`translate(${pt.x}, ${pt.y})`}>
                  <path
                    d="M 0 4.2 C 0 4.2 -4.8 1 -4.8 -1.8 A 2.4 2.4 0 0 1 0 -2.6 A 2.4 2.4 0 0 1 4.8 -1.8 C 4.8 1 0 4.2 0 4.2 Z"
                    fill={pt.active ? '#FF2D55' : 'rgba(255,255,255,0.2)'}
                  />
                </g>
              ))}
              <text
                x="52"
                y="55"
                textAnchor="middle"
                fill="#F4F4F6"
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                88
              </text>
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('brain')}
            className="text-left p-5 bg-[#0B0C10] border border-white/10 hover:border-[#8B5CF6]/40 rounded-xl transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#9CA3AF]">{t.liveCards.galacticBrain}</span>
              <ShieldCheck className="w-4 h-4 text-[#8B5CF6]" />
            </div>
            <div>
              <p className="font-mono text-xl sm:text-2xl font-semibold text-[#8B5CF6]">
                HYPER Mode
              </p>
              <p className="mt-1 text-xs text-[#00F0FF]">{t.liveCards.galacticBrainSub}</p>
            </div>
          </button>
        </div>

        <div className="lg:col-span-5 p-5 bg-[#0B0C10] border border-white/10 rounded-xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-xs text-[#9CA3AF]">{t.liveCards.harmonyRadar}</span>
            <button
              type="button"
              onClick={() => onNavigate('network')}
              className="text-xs font-mono text-[#00F0FF] hover:underline whitespace-nowrap shrink-0"
            >
              Simulate Axes →
            </button>
          </div>
          <HarmonyRadar
            axes={harmonyAxes}
            nominalLabel={t.liveCards.harmonyNominal}
            alertLabel={t.liveCards.harmonyAlert}
          />
        </div>
      </section>

      {/* Roadmap Timeline */}
      <section className="p-5 sm:p-6 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
            {t.roadmapTitle}
          </h2>
          <span className="font-mono text-xs text-[#FFD700]">EternalForge · 2026+</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {ROADMAP.map((item) => (
            <div
              key={item.phase}
              className={`p-4 bg-[#050505] border rounded-xl space-y-2 ${item.color}`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-mono">
                <span className="font-semibold text-[#F4F4F6]">{item.phase}</span>
                <span>{item.timeline}</span>
              </div>
              <p className="text-xs text-[#D1D5DB] leading-relaxed">{item.milestone}</p>
              <p className="font-mono text-[11px]">
                {item.state === 'DONE' ? '✅ Completed' : item.state === 'ACTIVE' ? '🟪 In Progress' : '🟪 EternalForge'}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contributing + Supreme Footer Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-[#00F0FF]">
            <GitBranch className="w-4 h-4" />
            <h3 className="font-display text-base font-semibold text-[#F4F4F6]">
              {t.contributingTitle}
            </h3>
          </div>
          <p className="text-sm text-[#D1D5DB]">{t.contributingText}</p>
          <pre className="p-3 bg-[#050505] border border-white/10 rounded-lg font-mono text-xs text-[#00E5A0] overflow-x-auto">
{`git checkout -b feature/your-cosmic-feature
git commit -m "feat: add interdimensional value bridge"
git push origin feature/your-cosmic-feature`}
          </pre>
        </div>

        <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl flex flex-col justify-between gap-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#FFD700]">
              <Heart className="w-4 h-4" />
              <span className="font-mono text-xs">NODE 001 · CIJOHO, KUNINGAN, WEST JAVA, INDONESIA</span>
            </div>
            <p className="text-sm text-[#E5E7EB] leading-relaxed">{t.supremePrinciple}</p>
          </div>
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#9CA3AF]">
            <span>{t.footerSummary}</span>
            <span className="text-[#00E5A0]">{t.nodeStatus}</span>
          </div>
        </div>
      </section>
    </div>
  );
};
