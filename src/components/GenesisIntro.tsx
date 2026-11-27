import React from 'react';
import { X } from 'lucide-react';
import { Logo } from './Logo.tsx';
import type { Role } from '../lib/types.ts';
import type { TranslationBundle } from '../lib/i18n.ts';

interface GenesisIntroProps {
  open: boolean;
  onClose: () => void;
  onBuildCivilization: () => void;
  role: Role;
  onSelectRole: (role: Role) => void;
  t: TranslationBundle;
}

const ROLES: Role[] = ['Galactic Citizen', 'Founder', 'Builder', 'Guardian'];

export const GenesisIntro: React.FC<GenesisIntroProps> = ({
  open,
  onClose,
  onBuildCivilization,
  role,
  onSelectRole,
  t,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={t.genesis.title}
    >
      <div className="min-h-screen max-w-5xl mx-auto px-4 sm:px-8 py-8 flex flex-col justify-between gap-8">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <Logo compact />
            <div>
              <p className="font-display text-sm font-semibold tracking-wider text-[#FFD700]">
                GALACTIC-CURRENCY · PHASE 5 ETERNALFORGE
              </p>
              <p className="text-xs text-[#9CA3AF]">
                KOSASIH · Node 001 · Cijoho, Kuningan, West Java, Indonesia
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#D1D5DB] border border-white/15 rounded-lg hover:border-white/30 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <X className="w-4 h-4" />
            {t.genesis.closeBtn}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <Logo showTree />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-[#00F0FF]">
                AETHERNOVA FORGE · OMNIGENESIS AI · GALACTIC CURRENCY NETWORK
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F4F6] leading-tight text-balance">
                {t.genesis.title}
              </h1>
              <p className="text-base text-[#D1D5DB] leading-relaxed">
                {t.genesis.lead}
              </p>
            </div>

            <div className="p-5 bg-[#0B0C10] border border-[#FFD700]/30 rounded-xl space-y-2">
              <p className="font-mono text-xs font-semibold text-[#FFD700]">
                {t.genesis.chronicleTitle}
              </p>
              <p className="text-sm text-[#E5E7EB] leading-relaxed">
                {t.genesis.chronicleBody}
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">
                {t.genesis.chooseRole}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ROLES.map((r) => {
                  const active = role === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => onSelectRole(r)}
                      className={`px-3 py-2.5 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#FFD700]/15 border-[#FFD700] text-[#FFD700]'
                          : 'bg-[#0B0C10] border-white/10 text-[#D1D5DB] hover:border-white/25'
                      }`}
                    >
                      {t.roles[r].label}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[#9CA3AF]">{t.roles[role].focus}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-semibold bg-[#FFD700] text-[#050505] rounded-lg hover:bg-[#FFD700]/90 transition-colors whitespace-nowrap shrink-0"
              >
                {t.genesis.enterBtn}
              </button>
              <button
                type="button"
                onClick={onBuildCivilization}
                className="px-5 py-2.5 text-sm font-semibold bg-[#00F0FF]/10 border border-[#00F0FF]/50 text-[#00F0FF] rounded-lg hover:bg-[#00F0FF]/20 transition-colors whitespace-nowrap shrink-0"
              >
                {t.genesis.buildBtn}
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9CA3AF]">
          <span>{t.footerSummary}</span>
          <span>{t.supremePrinciple}</span>
          <span className="font-mono text-[#00E5A0]">{t.nodeStatus}</span>
        </div>
      </div>
    </div>
  );
};
