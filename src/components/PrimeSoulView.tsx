import React, { useState } from 'react';
import { BookOpen, Database, Sparkles } from 'lucide-react';
import type { ChronicleEvent } from '../lib/types.ts';

interface PrimeSoulViewProps {
  galacticScore: number;
  chronicles: ChronicleEvent[];
  onPublishChronicle: (title: string, detail: string) => void;
}

export const PrimeSoulView: React.FC<PrimeSoulViewProps> = ({
  galacticScore,
  chronicles,
  onPublishChronicle,
}) => {
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');

  const handleInscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !detail.trim()) return;
    onPublishChronicle(title.trim(), detail.trim());
    setTitle('');
    setDetail('');
  };

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 bg-[#0B0C10] border border-[#8B5CF6]/35 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#8B5CF6]">06 · GALACTIC SOUL — AKASHA</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F6]">
            HoloMemory Crystal &amp; Eternal Civilization Ledger
          </h1>
          <p className="text-sm text-[#9CA3AF]">
            1,000-Year Holographic Storage · Every Galactic Citizen contribution remembered forever
          </p>
        </div>
        <div className="flex items-center gap-6 shrink-0">
          <div>
            <p className="font-mono text-xs text-[#9CA3AF]">SOUL / GALACTIC SCORE</p>
            <p className="font-mono text-2xl font-semibold text-[#FFD700] tabular-nums">
              {galacticScore.toLocaleString('en-US')}
            </p>
          </div>
          <div className="h-10 w-px bg-white/10" />
          <div>
            <p className="font-mono text-xs text-[#9CA3AF]">CIVILIZATION</p>
            <p className="font-mono text-2xl font-semibold text-[#00E5A0]">Growing</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-[#00F0FF]" />
            <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
              HoloMemory Crystal (1,000-Year Retention)
            </h2>
          </div>
          <p className="text-xs text-[#D1D5DB] leading-relaxed">
            Inscribe a milestone, village treaty, or Galactic Citizen deed into AKASHA. Stored redundantly across holographic crystal nodes and mesh satellites.
          </p>

          <form onSubmit={handleInscribe} className="space-y-3">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Milestone title (e.g. Cijoho Harvest Chronicle)"
              className="w-full px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm text-[#F4F4F6]"
            />
            <textarea
              rows={3}
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="Record the civilization memory..."
              className="w-full px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-sm text-[#F4F4F6]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-xs font-semibold bg-[#8B5CF6] text-white rounded-lg hover:bg-[#8B5CF6]/90 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              Inscribe into AKASHA (+12 Galactic Score)
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#FFD700]" />
              <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
                AKASHA Contribution &amp; Memory History
              </h2>
            </div>
            <span className="font-mono text-xs text-[#00E5A0] tabular-nums">
              {chronicles.length} Eternal Records
            </span>
          </div>

          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {chronicles.map((c) => (
              <div key={c.id} className="p-4 bg-[#050505] border border-white/10 rounded-xl space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#FFD700] font-semibold">{c.title}</span>
                  <span className="text-[#9CA3AF]">{c.timestamp}</span>
                </div>
                <p className="text-sm text-[#D1D5DB] leading-relaxed">{c.detail}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#9CA3AF] pt-1">
                  <span>Author: {c.author}</span>
                  <span className="text-[#00F0FF]">HoloHash: {c.hash}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
