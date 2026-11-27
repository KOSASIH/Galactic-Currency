import React, { useMemo, useState } from 'react';
import { BookOpen, Database, Download, Search, Sparkles } from 'lucide-react';
import type { ChronicleEvent, LayerId } from '../lib/types.ts';

interface PrimeSoulViewProps {
  galacticScore: number;
  chronicles: ChronicleEvent[];
  onPublishChronicle: (title: string, detail: string) => void;
}

const LAYER_FILTERS: Array<{ id: 'all' | LayerId; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'soul', label: 'AKASHA' },
  { id: 'money', label: 'Money' },
  { id: 'brain', label: 'Brain' },
  { id: 'world', label: 'World' },
  { id: 'heart', label: 'Heart' },
  { id: 'law', label: 'Law' },
];

export const PrimeSoulView: React.FC<PrimeSoulViewProps> = ({
  galacticScore,
  chronicles,
  onPublishChronicle,
}) => {
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [search, setSearch] = useState('');
  const [layerFilter, setLayerFilter] = useState<'all' | LayerId>('all');

  const handleInscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !detail.trim()) return;
    onPublishChronicle(title.trim(), detail.trim());
    setTitle('');
    setDetail('');
  };

  const filteredChronicles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return chronicles.filter((c) => {
      if (layerFilter !== 'all' && c.layer !== layerFilter) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.detail.toLowerCase().includes(q) ||
        c.author.toLowerCase().includes(q) ||
        c.hash.toLowerCase().includes(q)
      );
    });
  }, [chronicles, layerFilter, search]);

  const merkleRoot = useMemo(() => {
    let acc = 0x811c9dc5;
    for (const c of chronicles) {
      const text = `${c.id}:${c.hash}:${c.title}`;
      for (let i = 0; i < text.length; i++) {
        acc ^= text.charCodeAt(i);
        acc = Math.imul(acc, 0x01000193);
      }
    }
    return `0xHOLOMERKLE-${(acc >>> 0).toString(16).padStart(8, '0').toUpperCase()}`;
  }, [chronicles]);

  const handleExportChronicles = () => {
    const payload = {
      project: 'Galactic-Currency AKASHA Eternal Ledger',
      merkleRoot,
      totalRecords: chronicles.length,
      exportedAt: new Date().toISOString(),
      chronicles,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `akasha-chronicles-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 bg-[#0B0C10] border border-[#8B5CF6]/35 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#8B5CF6]">06 · GALACTIC SOUL — AKASHA</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F6] text-balance">
            HoloMemory Crystal &amp; Eternal Civilization Ledger
          </h1>
          <p className="text-sm text-[#9CA3AF]">
            1,000-Year Holographic Storage · Merkle Root: <span className="font-mono text-[#00F0FF]">{merkleRoot}</span>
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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#FFD700]" />
              <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
                AKASHA Contribution &amp; Memory History
              </h2>
            </div>
            <button
              type="button"
              onClick={handleExportChronicles}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-white/15 rounded-lg text-[#00F0FF] hover:border-[#00F0FF]"
            >
              <Download className="w-3.5 h-3.5" />
              Export Ledger ({chronicles.length})
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter chronicles or HoloHash..."
                className="w-full pl-8 pr-3 py-1.5 bg-[#050505] border border-white/15 rounded-lg text-xs text-[#F4F4F6]"
              />
            </div>
            <div className="flex flex-wrap gap-1">
              {LAYER_FILTERS.map((lf) => (
                <button
                  key={lf.id}
                  type="button"
                  onClick={() => setLayerFilter(lf.id)}
                  className={`px-2.5 py-1 text-[11px] font-mono rounded-md border transition-colors ${
                    layerFilter === lf.id
                      ? 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-[#8B5CF6]'
                      : 'bg-[#050505] border-white/10 text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {lf.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {filteredChronicles.length === 0 ? (
              <p className="py-8 text-center font-mono text-xs text-[#9CA3AF]">
                No chronicles matched this filter.
              </p>
            ) : (
              filteredChronicles.map((c) => (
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
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
