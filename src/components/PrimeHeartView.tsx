import React, { useEffect, useState } from 'react';
import { Heart, Lock, Send, ShieldCheck, Wind } from 'lucide-react';
import type { CurhatEntry } from '../lib/types.ts';

interface PrimeHeartViewProps {
  heartScore: number;
  qalbTokens: number;
  familySafe: boolean;
  curhatList: CurhatEntry[];
  onAddCurhat: (plaintext: string) => void;
  onHeartCheck: (delta: number) => void;
  onToggleFamilySafe: () => void;
  onConvertHeartToQalb: () => void;
  onExecuteTelepathicIntent: (intentText: string) => void;
}

const FULL_TURN = 6.283185307179586;
const QUARTER_TURN = 1.5707963267948966;

export const PrimeHeartView: React.FC<PrimeHeartViewProps> = ({
  heartScore,
  qalbTokens,
  familySafe,
  curhatList,
  onAddCurhat,
  onHeartCheck,
  onToggleFamilySafe,
  onConvertHeartToQalb,
  onExecuteTelepathicIntent,
}) => {
  const [curhatInput, setCurhatInput] = useState('');
  const [meditating, setMeditating] = useState(false);
  const [breathSec, setBreathSec] = useState(0); // 0..18 (4 inhale + 7 hold + 8 exhale = 19s cycle)
  const [thoughtIntent, setThoughtIntent] = useState('Send peace & 0.1 GCU gratitude to Mother in Cijoho');
  const [intentStatus, setIntentStatus] = useState('');

  useEffect(() => {
    if (!meditating) return;
    const id = window.setInterval(() => {
      setBreathSec((prev) => {
        const next = (prev + 1) % 19;
        if (next === 0) {
          onHeartCheck(1);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [meditating, onHeartCheck]);

  const breathCue = !meditating
    ? 'Ready: Inhale Calm (4s) · Hold Peace (7s) · Exhale Gratitude (8s)'
    : breathSec < 4
      ? `Inhale Calm · ${4 - breathSec}s`
      : breathSec < 11
        ? `Hold Peace · ${11 - breathSec}s`
        : `Exhale Gratitude · ${19 - breathSec}s`;

  const circleHearts = Array.from({ length: 10 }, (_, i) => {
    const angle = (FULL_TURN * i) / 10 - QUARTER_TURN;
    return {
      x: 70 + Math.cos(angle) * 48,
      y: 70 + Math.sin(angle) * 48,
      active: i < Math.round(heartScore / 10),
    };
  });

  const handleCurhatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!curhatInput.trim()) return;
    onAddCurhat(curhatInput.trim());
    setCurhatInput('');
  };

  const toggleMeditation = () => {
    setMeditating((prev) => {
      const next = !prev;
      if (next) {
        setBreathSec(0);
        onHeartCheck(2);
      }
      return next;
    });
  };

  const handleTransmitIntent = () => {
    if (heartScore < 70 || !thoughtIntent.trim()) return;
    onExecuteTelepathicIntent(thoughtIntent.trim());
    setIntentStatus('Compassionate intent verified by QALB Gate → Dispatched 0.1 GCU + inscribed in AKASHA.');
  };

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 bg-[#0B0C10] border border-[#FF2D55]/30 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#FF2D55]">04 · GALACTIC HEART — QALB</p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F4F6] text-balance">
            Heart, Peace, Mental Health &amp; Homomorphic Privacy
          </h1>
          <p className="text-sm text-[#9CA3AF]">
            Curhat sealed without ever being decrypted · Guided 4-7-8 Meditation · Family Safe Check · Telepathic Intent
          </p>
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <div>
            <p className="font-mono text-xs text-[#9CA3AF]">HEART</p>
            <p className="font-mono text-2xl font-semibold text-[#FF2D55] tabular-nums">
              Calm ({heartScore}/100)
            </p>
          </div>
          <div className="h-10 w-px bg-white/10" />
          <div>
            <p className="font-mono text-xs text-[#9CA3AF]">QALB BIO-TOKENS</p>
            <p className="font-mono text-2xl font-semibold text-[#00E5A0] tabular-nums">
              {qalbTokens.toFixed(1)}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl flex items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs text-[#9CA3AF]">WORLD HEART SCORE</p>
            <p className="font-mono text-3xl font-semibold text-[#F4F4F6] tabular-nums">{heartScore} / 100</p>
            <p className="text-xs text-[#00E5A0]">Peaceful · 10 hearts in circle</p>
            <button
              type="button"
              onClick={onConvertHeartToQalb}
              className="px-3 py-1.5 text-xs font-semibold bg-[#FF2D55]/15 border border-[#FF2D55]/50 text-[#FF2D55] rounded-lg hover:bg-[#FF2D55]/25 transition-colors"
            >
              Convert Heart Calm → +2 QALB
            </button>
          </div>
          <svg viewBox="0 0 140 140" className="w-28 h-28 shrink-0" aria-label="World Heart Score 10 Hearts Circle">
            <circle cx="70" cy="70" r="48" fill="none" stroke="rgba(255,45,85,0.22)" strokeWidth="1.2" />
            {circleHearts.map((pt, i) => (
              <g key={i} transform={`translate(${pt.x}, ${pt.y})`}>
                <path
                  d="M 0 5.5 C 0 5.5 -6.5 1.5 -6.5 -2.2 A 3.2 3.2 0 0 1 0 -3.2 A 3.2 3.2 0 0 1 6.5 -2.2 C 6.5 1.5 0 5.5 0 5.5 Z"
                  fill={pt.active ? '#FF2D55' : 'rgba(255,255,255,0.2)'}
                />
              </g>
            ))}
            <text
              x="70"
              y="74"
              textAnchor="middle"
              fill="#F4F4F6"
              fontSize="16"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              {heartScore}
            </text>
          </svg>
        </div>

        <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-[#00E5A0]">GUIDED 4-7-8 QALB MEDITATION</span>
            <Wind className="w-4 h-4 text-[#00E5A0]" />
          </div>
          <div className="flex items-center gap-4">
            <div
              className={`w-14 h-14 rounded-full border-2 border-[#00E5A0] bg-[#00E5A0]/10 flex items-center justify-center shrink-0 ${
                meditating ? 'animate-breath-ring' : ''
              }`}
            >
              <Heart className="w-5 h-5 text-[#FF2D55]" />
            </div>
            <p className="font-mono text-xs text-[#D1D5DB] leading-relaxed tabular-nums">{breathCue}</p>
          </div>
          <button
            type="button"
            onClick={toggleMeditation}
            className="w-full px-4 py-2 text-xs font-semibold bg-[#00E5A0]/15 border border-[#00E5A0]/50 text-[#00E5A0] rounded-lg hover:bg-[#00E5A0]/25 transition-colors"
          >
            {meditating ? 'Complete Calm Session' : 'Start Guided 4-7-8 Timer (+2 Heart)'}
          </button>
        </div>

        <div className="p-5 bg-[#0B0C10] border border-white/10 rounded-xl flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-[#00F0FF]">FAMILY SAFE CHECK · CIJOHO 001</span>
            <ShieldCheck className="w-4 h-4 text-[#00E5A0]" />
          </div>
          <div className="p-3 bg-[#050505] border border-white/10 rounded-lg text-xs space-y-1">
            <p className="font-mono text-[#00E5A0]">
              Family Status: {familySafe ? 'Safe · All Beacon Nodes Confirmed' : 'Verification Requested'}
            </p>
            <p className="text-[#9CA3AF]">
              Instant zero-data mesh ping for parents, elders &amp; children.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onToggleFamilySafe}
              className="flex-1 px-3 py-2 text-xs font-semibold bg-[#00F0FF]/15 border border-[#00F0FF]/50 text-[#00F0FF] rounded-lg hover:bg-[#00F0FF]/25"
            >
              Confirm Family Safe
            </button>
            <button
              type="button"
              onClick={() => onHeartCheck(1)}
              className="px-3 py-2 text-xs font-semibold bg-[#FF2D55]/15 border border-[#FF2D55]/50 text-[#FF2D55] rounded-lg hover:bg-[#FF2D55]/25 whitespace-nowrap"
            >
              Heart Check +1
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#8B5CF6]" />
              <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
                Curhat — Homomorphic Encrypted Sanctuary
              </h2>
            </div>
            <span className="font-mono text-xs text-[#8B5CF6]">Zero Plaintext Stored</span>
          </div>
          <p className="text-xs text-[#9CA3AF]">
            Your curhatan is sealed immediately into a cryptographic ciphertext digest so calm-score telemetry can be verified without exposing a single plaintext word.
          </p>

          <form onSubmit={handleCurhatSubmit} className="space-y-3">
            <textarea
              rows={3}
              value={curhatInput}
              onChange={(e) => setCurhatInput(e.target.value)}
              placeholder="Write what is in your heart... (sealed immediately into HE-ciphertext)"
              className="w-full px-3 py-2.5 bg-[#050505] border border-white/15 rounded-lg text-sm text-[#F4F4F6] focus:outline-none focus:border-[#FF2D55]"
            />
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold bg-[#FF2D55] text-white rounded-lg hover:bg-[#FF2D55]/90 transition-colors"
            >
              Seal Curhat with Homomorphic Encryption
            </button>
          </form>

          <div className="space-y-2 max-h-48 overflow-y-auto">
            {curhatList.map((entry) => (
              <div key={entry.id} className="p-3 bg-[#050505] border border-white/10 rounded-lg font-mono text-xs space-y-1">
                <div className="flex justify-between text-[#9CA3AF]">
                  <span>{entry.timestamp}</span>
                  <span className="text-[#00E5A0]">HE-Verified · Calm +{entry.moodScore}</span>
                </div>
                <p className="text-[#8B5CF6] break-all">{entry.ciphertext}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 p-5 bg-[#0B0C10] border border-white/10 rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-[#F4F4F6]">
              Telepathic Intent Compiler
            </h2>
            <span className="font-mono text-xs text-[#00F0FF]">Thought → Intent</span>
          </div>
          <p className="text-xs text-[#D1D5DB] leading-relaxed">
            Translates compassionate thought intent into a 0.1 GCU gratitude settlement + AKASHA blessing when QALB Calm Score ≥ 70/100.
          </p>
          <input
            type="text"
            value={thoughtIntent}
            onChange={(e) => setThoughtIntent(e.target.value)}
            className="w-full px-3 py-2 bg-[#050505] border border-white/15 rounded-lg text-xs text-[#F4F4F6]"
          />
          <div className="p-3 bg-[#050505] border border-[#00F0FF]/30 rounded-lg font-mono text-xs space-y-1">
            <p className="text-[#00F0FF]">THOUGHT INTENT BUFFER</p>
            <p className="text-[#D1D5DB]">{thoughtIntent}</p>
            <p className={heartScore >= 70 ? 'text-[#00E5A0]' : 'text-[#FF2D55]'}>
              QALB Gate: {heartScore}/100 ({heartScore >= 70 ? 'Calm Verified' : 'Calm Needed ≥ 70'})
            </p>
          </div>
          <button
            type="button"
            disabled={heartScore < 70 || !thoughtIntent.trim()}
            onClick={handleTransmitIntent}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold bg-[#00F0FF] text-[#050505] rounded-lg hover:bg-[#00F0FF]/90 disabled:opacity-40"
          >
            <Send className="w-3.5 h-3.5" />
            Transmit Compassionate Intent (0.1 GCU)
          </button>
          {intentStatus && (
            <p className="font-mono text-[11px] text-[#00E5A0]">{intentStatus}</p>
          )}
        </div>
      </div>
    </div>
  );
};
