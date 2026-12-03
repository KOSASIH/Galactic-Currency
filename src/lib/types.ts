export type Language = 'EN' | 'ID' | 'SU';

export type Role = 'Galactic Citizen' | 'Founder' | 'Builder' | 'Guardian';

export type LayerId =
  | 'command'
  | 'money'
  | 'brain'
  | 'world'
  | 'heart'
  | 'law'
  | 'soul'
  | 'network';

export interface CurrencyItem {
  id: number;
  symbol: string;
  name: string;
  family: string;
  familyId: number;
  civilization: string;
  backing: string;
  priceGcu: number;
  connectedToGcu: boolean;
  totalSupply: string;
}

export interface LiveAnchoredPrice {
  symbol: string;
  anchor_coin: string | null;
  anchor_symbol: string;
  anchor_usd_price: number | null;
  live_price_gcu: number | null;
  change_24h_pct: number | null;
  market_cap_usd: number | null;
  last_updated: string | null;
  source: string;
  note?: string;
}

export interface ForecastHorizonPoint {
  step: number;
  year: number;
  medianGcu: number;
  lowP10: number;
  highP90: number;
}

export interface ArbitrageOpportunity {
  id: string;
  route: string;
  spreadBps: number;
  estNetGainPct: number;
  confidencePct: number;
  latencyMs: number;
  engine: string;
}

export interface ChronicleEvent {
  id: string;
  timestamp: string;
  layer: LayerId;
  title: string;
  detail: string;
  hash: string;
  author: string;
}

export interface ProofReceipt {
  txHash: string;
  from: string;
  to: string;
  amountGcu: number;
  finalityMs: number;
  zkProof: string;
  commitment?: string;
  merkleRoot?: string;
  timestamp: string;
  village: string;
}

export interface WarisLock {
  id: string;
  beneficiary: string;
  amountTemporal: number;
  lockYears: number;
  unlockDate: string;
  status: 'LOCKED_10Y' | 'MATURED';
  txHash: string;
}

export interface CurhatEntry {
  id: string;
  timestamp: string;
  ciphertext: string;
  moodScore: number;
  verifiedHomomorphic: boolean;
}

export interface HarmonyAxes {
  economy: number;
  brain: number;
  ecology: number;
  heart: number;
  law: number;
  soul: number;
  network: number;
}

export interface GovernanceProposal {
  id: string;
  title: string;
  category: string;
  votesFor: number;
  votesAgainst: number;
  quorumPct: number;
  royaltyAllocation: string;
  userVoted?: 'FOR' | 'AGAINST';
}
