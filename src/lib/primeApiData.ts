import crypto from 'node:crypto';
import { AGINexus } from '../agi/agi-engine.ts';
import { QuantumAIBridge } from '../ai/quantum-ai-bridge.ts';
import type { ChronicleEvent, CurrencyItem, ForecastHorizonPoint, LiveAnchoredPrice } from './types.ts';

const agiSingleton = new AGINexus({
  consciousnessLevel: Number(process.env.AGI_CONSCIOUSNESS_LEVEL) || 9.9,
});
const quantumSingleton = new QuantumAIBridge({
  qubits: Number(process.env.QUANTUM_QUBITS) || 1024,
});

const serverChronicles: ChronicleEvent[] = [
  {
    id: 'chr-001',
    timestamp: 'CHRONICLE 001 · CIJOHO',
    layer: 'soul',
    title: 'CHRONICLE 001 — CIJOHO GENESIS',
    detail:
      'Citizen Ahmad in Cijoho sent 10 GCU to his mother in 1 second. TANI LANGIT tower harvested. QALB is calm. WARIS is locked. AKASHA is eternal.',
    hash: '0xGALACTIC9F2B...CIJOHO001',
    author: 'KOSASIH · Node 001',
  },
  {
    id: 'chr-002',
    timestamp: 'PHASE 5 · ETERNALFORGE',
    layer: 'world',
    title: '1,000 Tani Langit Towers Online',
    detail: '50,000 kg Element Rice & 132,075 kWh solar generation synced across GCU Mesh.',
    hash: '0xTANILANGIT88C...1000TW',
    author: 'Tani Langit Collective',
  },
];

const verifiedProofRegistry = new Map<
  string,
  {
    payload: string;
    commitment: string;
    merkleRoot: string;
    starkProof: string;
    issuedAt: string;
  }
>();

export interface FamilySpec {
  id: number;
  key: string;
  name: string;
  description: string;
  seeds: Array<{
    symbol: string;
    name: string;
    civilization: string;
    backing: string;
    priceGcu: number;
    totalSupply: string;
  }>;
  prefixes: string[];
  backingPool: string[];
  civPool: string[];
}

export const CURRENCY_FAMILIES: FamilySpec[] = [
  {
    id: 1,
    key: 'stellar',
    name: 'Stellar Tokens',
    description: 'Core galaxy tokens connecting star systems and universal exchange.',
    seeds: [
      { symbol: 'GCU', name: 'Galactic Credit Unit', civilization: 'Universal', backing: 'Universal Value Consensus', priceGcu: 1.0, totalSupply: '1,000,000,000,000,000' },
      { symbol: 'ARC', name: 'Arcturian Coin', civilization: 'Arcturian', backing: 'Arcturian Star Energy', priceGcu: 42.5, totalSupply: '1,000,000,000,000' },
      { symbol: 'NEX', name: 'Nexus Token', civilization: 'Pleiadian', backing: 'Nexus Field', priceGcu: 17.3, totalSupply: '500,000,000,000' },
      { symbol: 'VOID', name: 'Void Energy Coin', civilization: 'Universal', backing: 'Void Energy', priceGcu: 0.0077, totalSupply: '1,000,000,000,000,000,000' },
      { symbol: 'FLUX', name: 'Flux Capacitor Token', civilization: 'Andromedan', backing: 'Quantum Flux', priceGcu: 128.9, totalSupply: '200,000,000,000' },
      { symbol: 'ANF', name: 'AetherNova Forge Token', civilization: 'AetherNova', backing: 'Burn-on-Use Forge Utility', priceGcu: 185.0, totalSupply: '100,000,000' },
      { symbol: 'OMNI', name: '$OMNI Governance Token', civilization: 'OmniGenesis', backing: '20% Innovation Royalties', priceGcu: 420.0, totalSupply: 'Elastic' },
      { symbol: 'OGEN', name: '$OGEN Ecosystem Token', civilization: 'OmniGenesis', backing: 'Ecosystem Royalty Stream', priceGcu: 88.8, totalSupply: 'Elastic' },
      { symbol: 'SOL', name: 'Sol Token', civilization: 'Arcturian', backing: 'Solar Corona Reserve', priceGcu: 95.4, totalSupply: '639,426,798,458,244' },
      { symbol: 'GALC', name: 'Galactic Core Reserve', civilization: 'Cijoho 001 · Universal', backing: 'Galactic Citizen Consensus', priceGcu: 1000.0, totalSupply: '10,000,000,000' },
    ],
    prefixes: ['ALPH', 'VEGA', 'RIGL', 'SIRI', 'ALTA', 'DENB', 'POLR', 'ANTARES', 'CAPEL', 'NOVA'],
    backingPool: ['Starlight Flux', 'Solar Corona', 'Nebula Resonance', 'Stellar Consensus'],
    civPool: ['Universal', 'Arcturian', 'Pleiadian', 'Andromedan', 'Lyran'],
  },
  {
    id: 2,
    key: 'civilization',
    name: 'Civilization-Specific Coins',
    description: 'Village, sovereign, and planetary coins anchored to GCU — starting from Cijoho 001.',
    seeds: [
      { symbol: 'CIJOHO', name: 'Koin Cijoho', civilization: 'Cijoho, Kuningan', backing: 'Village Tani Langit & GCU Mesh', priceGcu: 3.25, totalSupply: '100,000,000' },
      { symbol: 'KUNINGAN', name: 'Koin Kuningan', civilization: 'Kuningan, West Java', backing: 'Ciremai Agro-Solar Grid', priceGcu: 12.5, totalSupply: '500,000,000' },
      { symbol: 'INDONESIA', name: 'Koin Indonesia', civilization: 'Nusantara Federation', backing: 'Archipelago Citizen Reserve', priceGcu: 62.8, totalSupply: '17,000,000,000' },
      { symbol: 'SUNDA', name: 'Koin Pasundan', civilization: 'West Java Highland', backing: 'Cultural Harmony Reserve', priceGcu: 8.88, totalSupply: '250,000,000' },
      { symbol: 'CIREBON', name: 'Koin Cirebon', civilization: 'Cirebon Harbor', backing: 'Coastal Trade Bridge', priceGcu: 5.4, totalSupply: '200,000,000' },
      { symbol: 'BANDUNG', name: 'Koin Bandung', civilization: 'Parahyangan Tech Hub', backing: 'Builder Innovation Pool', priceGcu: 14.2, totalSupply: '300,000,000' },
      { symbol: 'LYRA-C', name: 'Lyran Commonwealth Coin', civilization: 'Lyran', backing: 'Harmonic Treaties', priceGcu: 31.4, totalSupply: '900,000,000' },
      { symbol: 'ORION-C', name: 'Orion Guild Credit', civilization: 'Orion', backing: 'Interstellar Guilds', priceGcu: 24.0, totalSupply: '1,200,000,000' },
    ],
    prefixes: ['DESA', 'KOTA', 'NUSA', 'GAL', 'CIV', 'STAR', 'FED', 'CTZN', 'KNG', 'JBR'],
    backingPool: ['Village GCU Node', 'Community Harvest', 'Local Solar Mesh', 'Civic Consensus'],
    civPool: ['Cijoho 001', 'Kuningan', 'West Java', 'Nusantara', 'Galactic Federation'],
  },
  {
    id: 3,
    key: 'element',
    name: 'Element Tokens',
    description: 'Physical sustenance & elemental reserves — TANI LANGIT rice is an Element Token.',
    seeds: [
      { symbol: 'EMAS', name: 'Emas Reserve Token', civilization: 'Universal', backing: 'Refined Cosmic Gold', priceGcu: 2650.0, totalSupply: '21,000,000' },
      { symbol: 'BERAS', name: 'Beras Tani Langit', civilization: 'Cijoho 001 · Tani Langit', backing: '50,000 kg Vertical Rice Harvest', priceGcu: 1.45, totalSupply: '50,000,000' },
      { symbol: 'AIR', name: 'Air Murni Token', civilization: 'Ciremai Spring', backing: 'Purified Mountain Water', priceGcu: 0.95, totalSupply: '500,000,000' },
      { symbol: 'TANAH', name: 'Tanah Subur Token', civilization: 'Kuningan', backing: 'Regenerative Soil Stewardship', priceGcu: 19.2, totalSupply: '100,000,000' },
      { symbol: 'ANGIN', name: 'Angin Turbin Credit', civilization: 'Nusantara', backing: 'Kinetic Wind Capture', priceGcu: 2.3, totalSupply: '300,000,000' },
      { symbol: 'GEOT', name: 'Geothermal Spark', civilization: 'Ciremai Caldera', backing: 'Thermal Earth Core', priceGcu: 7.4, totalSupply: '150,000,000' },
    ],
    prefixes: ['ELM', 'PADI', 'H2O', 'TERRA', 'MINR', 'AUR', 'SILV', 'LITH', 'FER', 'CARB'],
    backingPool: ['Tani Langit Rice', 'Living Soil Reserve', 'Pure Spring Water', 'Crystalline Mineral'],
    civPool: ['Cijoho 001', 'Tani Langit', 'Kuningan', 'Terra Gaia'],
  },
  {
    id: 4,
    key: 'energy',
    name: 'Energy Currencies',
    description: 'Electricity from TANI LANGIT towers, solar grids, dark matter, and zero-point energy.',
    seeds: [
      { symbol: 'SOLAR', name: 'Solar Tower kWh', civilization: 'Tani Langit Grid', backing: '132,075 kWh Tower Output', priceGcu: 0.42, totalSupply: '1,000,000,000' },
      { symbol: 'DRK', name: 'Dark Matter Coin', civilization: 'Sirian', backing: 'Dark Matter Density', priceGcu: 9999.0, totalSupply: '100,000,000' },
      { symbol: 'ANT', name: 'Antimatter Token', civilization: 'Universal', backing: 'Antimatter Containment', priceGcu: 50000.0, totalSupply: '1,000,000' },
      { symbol: 'GCU-E', name: 'Galactic Tower Energy', civilization: 'AetherNova', backing: 'Tower Clean Electricity', priceGcu: 6.18, totalSupply: '500,000,000' },
      { symbol: 'ZRO', name: 'Zero Point Token', civilization: 'Vegan', backing: 'Zero-Point Vacuum Energy', priceGcu: 0.001, totalSupply: '1,000,000,000,000,000,000,000' },
    ],
    prefixes: ['KWH', 'ZPE', 'FUSN', 'PHOT', 'ION', 'PLSM', 'DYN', 'VOLT', 'WATT', 'THERM'],
    backingPool: ['Tani Langit Solar', 'FluxEnergy Harvester', 'Zero-Point Vacuum', 'Clean Microgrid'],
    civPool: ['Tani Langit', 'Sirian', 'Vegan', 'Universal'],
  },
  {
    id: 5,
    key: 'dimensional',
    name: 'Dimensional Tokens',
    description: 'Multi-dimensional value stores across Galactic World ecology and spatial bridges.',
    seeds: [
      { symbol: 'ETH2', name: 'Ether Prime', civilization: 'Zeta Reticulan', backing: 'Ether Field', priceGcu: 8.8, totalSupply: '1,000,000,000' },
      { symbol: 'MRF', name: 'Morphic Field Token', civilization: 'Cassiopeian', backing: 'Morphic Field', priceGcu: 12.0, totalSupply: '1,200,000,000' },
      { symbol: 'GALW', name: 'Galactic World Atlas', civilization: 'Galactic World', backing: 'Cross-Realm Coordinates', priceGcu: 144.0, totalSupply: '50,000,000' },
      { symbol: 'FOLD', name: 'Spatial Fold Credit', civilization: 'Andromedan', backing: 'Wormhole Routing', priceGcu: 64.5, totalSupply: '200,000,000' },
    ],
    prefixes: ['DIM', 'HYPR', 'FOLD', 'ASTR', 'VORT', 'TESS', 'PLAN', 'REALM', 'AXIS', 'SPAC'],
    backingPool: ['Galactic World Anchor', 'Dimensional Rift', 'Morphic Resonance', 'Spatial Topology'],
    civPool: ['Zeta Reticulan', 'Cassiopeian', 'Galactic World', 'Andromedan'],
  },
  {
    id: 6,
    key: 'bio',
    name: 'Bio-Tokens',
    description: 'Life-form based tokens where Heart Score (QALB) and living ecology convert into value.',
    seeds: [
      { symbol: 'BIO', name: 'BioToken', civilization: 'AetherNova', backing: 'Bio-Plasma Resonance', priceGcu: 7.77, totalSupply: '7,770,000,000' },
      { symbol: 'QALB', name: 'QALB Peace Credit', civilization: 'Global Heart Circle', backing: 'World Heart Score 88/100', priceGcu: 8.8, totalSupply: '880,000,000' },
      { symbol: 'SYMB', name: 'EtherBio Symbiont', civilization: 'Living Smart Grid', backing: 'Biometric Ecology', priceGcu: 23.4, totalSupply: '300,000,000' },
      { symbol: 'LIFE', name: 'Vitality Seed Coin', civilization: 'Cijoho Ecology', backing: 'Reforestation & Calm Heart', priceGcu: 4.5, totalSupply: '1,000,000,000' },
    ],
    prefixes: ['DNA', 'CELL', 'FLORA', 'HEART', 'PEACE', 'VITA', 'LEAF', 'PULSE', 'GAIA', 'BLOOM'],
    backingPool: ['Heart Calm Index', 'Living Biosystem', 'Ecological Vitality', 'Human Well-Being'],
    civPool: ['QALB Circle', 'AetherNova', 'Cijoho 001', 'Gaia'],
  },
  {
    id: 7,
    key: 'quantum',
    name: 'Quantum Coins',
    description: 'Superposition-based tokens secured by AEGIS CRYSTALS-Kyber & ZK-STARK proofs.',
    seeds: [
      { symbol: 'QBT', name: 'Qubit Token', civilization: 'Universal', backing: '1024-Qubit Entanglement', priceGcu: 555.0, totalSupply: '1,000,000,000' },
      { symbol: 'SNL', name: 'Singularity Mirror Coin', civilization: 'Antarian', backing: 'Singularity Horizon', priceGcu: 1000.0, totalSupply: '1,000,000,000' },
      { symbol: 'OMP', name: 'OmniParticle Credit', civilization: 'Universal', backing: 'Particle Parallelism', priceGcu: 77.7, totalSupply: '7,770,000,000' },
      { symbol: 'AEGIS', name: 'AEGIS Quantum Shield', civilization: 'AEGIS Defense', backing: 'Post-Quantum Lattice', priceGcu: 256.0, totalSupply: '256,000,000' },
    ],
    prefixes: ['QUB', 'BELL', 'STARK', 'KYB', 'ENTG', 'PHAS', 'WAVE', 'SUPR', 'QUAN', 'LATT'],
    backingPool: ['Quantum Superposition', 'AEGIS Lattice', 'Bell State |Phi+>', 'ZK-STARK Proof'],
    civPool: ['Universal', 'Antarian', 'AEGIS Council', 'Quantum Hive'],
  },
  {
    id: 8,
    key: 'neural',
    name: 'Neural Credits',
    description: 'Consciousness-backed tokens where AGI Nexus intelligence and alignment create value.',
    seeds: [
      { symbol: 'PSI', name: 'PsiWave Credit', civilization: 'Lyran', backing: 'Precognitive Routing', priceGcu: 3.85, totalSupply: '3,850,000,000' },
      { symbol: 'NEU', name: 'Neural Credit', civilization: 'Orion', backing: '12-Layer Neural Consensus', priceGcu: 21.0, totalSupply: '2,100,000,000' },
      { symbol: 'AGIX', name: 'AGI Nexus Credit', civilization: 'OmniGenesis', backing: 'IQ 10,000 Alignment', priceGcu: 99.0, totalSupply: '990,000,000' },
      { symbol: 'MIND', name: 'GodLock Alignment Unit', civilization: 'OmniGenesis', backing: 'Safeguard Verification', priceGcu: 50.0, totalSupply: '500,000,000' },
    ],
    prefixes: ['SYN', 'CORT', 'AXON', 'THGT', 'COGN', 'NOUS', 'MIND', 'INTL', 'DEEP', 'ATTN'],
    backingPool: ['Neural Consensus', 'AGI Consciousness', 'Causal Graph Reasoning', 'God Lock Safeguard'],
    civPool: ['OmniGenesis', 'Lyran', 'Orion', 'AGI Nexus'],
  },
  {
    id: 9,
    key: 'temporal',
    name: 'Temporal Coins',
    description: 'Time-locked inheritance instruments (WARIS) protecting children for 10+ years.',
    seeds: [
      { symbol: 'WARIS', name: 'WARIS Inheritance Coin', civilization: 'Cijoho Family Trust', backing: '10-Year Time-Locked Vault', priceGcu: 365.0, totalSupply: '100,000,000' },
      { symbol: 'TMP', name: 'Temporal Coin', civilization: 'Universal', backing: 'Temporal Flux Lock', priceGcu: 365.0, totalSupply: '3,650,000,000' },
      { symbol: 'ECH', name: 'EternalEcho Token', civilization: 'Universal', backing: 'Self-Fulfilling Liquidity', priceGcu: 999.9, totalSupply: '999,000,000' },
      { symbol: 'VOIDT', name: 'VoidTime Finality Coin', civilization: 'VoidTime Compute', backing: 'Sub-ms Temporal Settlement', priceGcu: 120.0, totalSupply: '500,000,000' },
    ],
    prefixes: ['TIME', 'ERA', 'EPOCH', 'NEXT', 'HEIR', 'TRUST', 'LEGACY', 'CHRON', 'DECADE', 'HOUR'],
    backingPool: ['10-Year WARIS Lock', 'Akasha Time Ledger', 'Generational Trust', 'VoidTime Finality'],
    civPool: ['Family Trust', 'Universal', 'Cijoho 001', 'AKASHA'],
  },
  {
    id: 10,
    key: 'void',
    name: 'Void Currencies',
    description: 'Dark-energy anchored currencies at the deepest OmniGenesis layer.',
    seeds: [
      { symbol: 'OMNI-V', name: 'OmniGenesis Void', civilization: 'OmniGenesis', backing: 'Deepest Layer Genesis', priceGcu: 8888.0, totalSupply: '10,000,000' },
      { symbol: 'AKASHA', name: 'Akasha Eternal Unit', civilization: 'Galactic Soul', backing: '1,000-Year HoloMemory', priceGcu: 1000.0, totalSupply: '100,000,000' },
      { symbol: 'NULL0', name: 'Null Singularity Coin', civilization: 'Void Clan', backing: 'Vacuum Symmetry', priceGcu: 777.0, totalSupply: '77,000,000' },
      { symbol: 'ETHER0', name: 'Primordial Ether', civilization: 'OmniGenesis', backing: 'Unmanifest Potential', priceGcu: 1618.0, totalSupply: '16,180,000' },
    ],
    prefixes: ['OMN', 'VEX', 'NUL', 'SHD', 'OBS', 'ABY', 'ZEN', 'INF', 'SRC', 'END'],
    backingPool: ['OmniGenesis Anchor', 'Dark Energy Horizon', 'HoloMemory Crystal', 'Primordial Void'],
    civPool: ['OmniGenesis', 'Galactic Soul', 'Void Clan', 'Multiverse'],
  },
];

let cached1000Currencies: CurrencyItem[] | null = null;

export function getAll1000Currencies(): CurrencyItem[] {
  if (cached1000Currencies) return cached1000Currencies;

  const list: CurrencyItem[] = [];
  let globalId = 1;

  for (const fam of CURRENCY_FAMILIES) {
    for (const seed of fam.seeds) {
      list.push({
        id: globalId++,
        symbol: seed.symbol,
        name: seed.name,
        family: fam.name,
        familyId: fam.id,
        civilization: seed.civilization,
        backing: seed.backing,
        priceGcu: seed.priceGcu,
        connectedToGcu: true,
        totalSupply: seed.totalSupply,
      });
    }

    const remaining = 100 - fam.seeds.length;
    for (let i = 0; i < remaining; i++) {
      const prefix = fam.prefixes[i % fam.prefixes.length];
      const series = Math.floor(i / fam.prefixes.length) + 1;
      const symbol = `${prefix}${series < 10 ? '0' : ''}${series}-${fam.id}`;
      const digest = crypto.createHash('md5').update(symbol).digest();
      const rawPrice = ((digest.readUInt32BE(0) % 500000) + 10) / 1000;
      const backing = fam.backingPool[i % fam.backingPool.length];
      const civ = fam.civPool[i % fam.civPool.length];

      list.push({
        id: globalId++,
        symbol,
        name: `${prefix} ${fam.name.split(' ')[0]} #${i + 1}`,
        family: fam.name,
        familyId: fam.id,
        civilization: civ,
        backing,
        priceGcu: Number(rawPrice.toFixed(4)),
        connectedToGcu: true,
        totalSupply: `${((digest.readUInt16BE(4) % 900) + 100).toLocaleString('en-US')},000,000`,
      });
    }
  }

  cached1000Currencies = list;
  return list;
}

// ── Live Price Oracle v3.1 (CoinGecko public API, 5-min server-side cache, no API key) ──
const COINGECKO_MARKETS_URL =
  'https://api.coingecko.com/api/v3/coins/markets' +
  '?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false';

export const ANCHOR_MAP: Record<string, { coingecko_id: string; scale: number; label: string }> = {
  GCU: { coingecko_id: 'bitcoin', scale: 1 / 60000, label: '1/60,000 BTC' },
  ARC: { coingecko_id: 'ethereum', scale: 1 / 40, label: '1/40 ETH' },
  NEX: { coingecko_id: 'solana', scale: 1 / 8, label: '1/8 SOL' },
  FLUX: { coingecko_id: 'binancecoin', scale: 1 / 4.5, label: '1/4.5 BNB' },
  QBT: { coingecko_id: 'cardano', scale: 1000, label: 'ADA × 1,000' },
  DRK: { coingecko_id: 'polkadot', scale: 1000, label: 'DOT × 1,000' },
  PSI: { coingecko_id: 'chainlink', scale: 1, label: 'LINK 1:1' },
  NEU: { coingecko_id: 'avalanche-2', scale: 1, label: 'AVAX 1:1' },
};

interface CoinMarketEntry {
  id: string;
  symbol?: string;
  name?: string;
  current_price?: number;
  market_cap?: number;
  price_change_percentage_24h?: number;
  last_updated?: string;
}

const oracleCache: {
  markets: CoinMarketEntry[];
  fetchedAt: number;
  usingFallback: boolean;
} = {
  markets: [],
  fetchedAt: 0,
  usingFallback: false,
};

const ORACLE_CACHE_TTL_MS = 300 * 1000; // 5 minutes

const FALLBACK_MARKETS: CoinMarketEntry[] = [
  { id: 'bitcoin', symbol: 'btc', name: 'Bitcoin', current_price: 92450, price_change_percentage_24h: 1.84, market_cap: 1830000000000, last_updated: new Date().toISOString() },
  { id: 'ethereum', symbol: 'eth', name: 'Ethereum', current_price: 3320, price_change_percentage_24h: 2.12, market_cap: 399000000000, last_updated: new Date().toISOString() },
  { id: 'solana', symbol: 'sol', name: 'Solana', current_price: 215, price_change_percentage_24h: 3.45, market_cap: 102000000000, last_updated: new Date().toISOString() },
  { id: 'binancecoin', symbol: 'bnb', name: 'BNB', current_price: 645, price_change_percentage_24h: 0.92, market_cap: 93000000000, last_updated: new Date().toISOString() },
  { id: 'cardano', symbol: 'ada', name: 'Cardano', current_price: 0.94, price_change_percentage_24h: 4.1, market_cap: 33000000000, last_updated: new Date().toISOString() },
  { id: 'polkadot', symbol: 'dot', name: 'Polkadot', current_price: 8.4, price_change_percentage_24h: 1.65, market_cap: 12000000000, last_updated: new Date().toISOString() },
  { id: 'chainlink', symbol: 'link', name: 'Chainlink', current_price: 18.7, price_change_percentage_24h: 2.9, market_cap: 11700000000, last_updated: new Date().toISOString() },
  { id: 'avalanche-2', symbol: 'avax', name: 'Avalanche', current_price: 39.2, price_change_percentage_24h: 1.4, market_cap: 16000000000, last_updated: new Date().toISOString() },
];

async function refreshOracleCache(): Promise<void> {
  const now = Date.now();
  if (oracleCache.markets.length > 0 && now - oracleCache.fetchedAt < ORACLE_CACHE_TTL_MS) {
    return;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const marketsRes = await fetch(COINGECKO_MARKETS_URL, {
      headers: { 'User-Agent': 'GalacticCurrency/5.0' },
      signal: controller.signal,
    });

    if (marketsRes.ok) {
      const json = (await marketsRes.json()) as unknown;
      if (Array.isArray(json) && json.length > 0) {
        oracleCache.markets = json as CoinMarketEntry[];
        oracleCache.fetchedAt = now;
        oracleCache.usingFallback = false;
      }
    }
  } catch {
    // Fall back silently to stale or baseline snapshot if rate-limited/offline
  } finally {
    clearTimeout(timer);
  }

  if (oracleCache.markets.length === 0) {
    oracleCache.markets = FALLBACK_MARKETS;
    oracleCache.fetchedAt = now;
    oracleCache.usingFallback = true;
  }
}

export async function getLiveMarketPayload(symbol?: string) {
  await refreshOracleCache();

  const buildAnchored = (sym: string): LiveAnchoredPrice | null => {
    const upper = sym.toUpperCase();
    const anchor = ANCHOR_MAP[upper];
    if (!anchor) return null;
    const coin = oracleCache.markets.find((c) => c.id === anchor.coingecko_id);
    if (!coin) return null;
    const usdPrice = Number(coin.current_price ?? 0);

    return {
      symbol: upper,
      anchor_coin: coin.name ?? null,
      anchor_symbol: (coin.symbol ?? '').toUpperCase(),
      anchor_usd_price: usdPrice,
      live_price_gcu: Number((usdPrice * anchor.scale).toFixed(8)),
      change_24h_pct: coin.price_change_percentage_24h ?? null,
      market_cap_usd: coin.market_cap ?? null,
      last_updated: coin.last_updated ?? null,
      source: oracleCache.usingFallback ? 'coingecko-snapshot-fallback' : 'coingecko',
      note: `Anchored to ${anchor.label}`,
    };
  };

  if (symbol) {
    const match = buildAnchored(symbol);
    if (!match) {
      return {
        status: 404,
        body: {
          error: `No live anchor for '${symbol.toUpperCase()}'`,
          anchored_symbols: Object.keys(ANCHOR_MAP),
        },
      };
    }
    return { status: 200, body: match };
  }

  const all = Object.keys(ANCHOR_MAP)
    .map((s) => buildAnchored(s))
    .filter((x): x is LiveAnchoredPrice => x !== null);

  const gcuEntry = all.find((x) => x.symbol === 'GCU');
  const gcuUsdApprox = gcuEntry?.anchor_usd_price
    ? Number((gcuEntry.anchor_usd_price / 60000).toFixed(4))
    : 1.54;

  return {
    status: 200,
    body: {
      live_anchored_prices: all,
      count: all.length,
      fx_reference: {
        gcu_usd_anchor: gcuUsdApprox,
        usd_idr_reference: 15850,
      },
      source: oracleCache.usingFallback
        ? 'CoinGecko offline snapshot fallback (5m cache)'
        : 'CoinGecko public API (no API key)',
      cache_ttl_seconds: ORACLE_CACHE_TTL_MS / 1000,
      cached_at: new Date(oracleCache.fetchedAt || Date.now()).toISOString(),
      note: 'Galactic-Currency live market feeds refresh every 5 minutes server-side via CoinGecko public API.',
    },
  };
}

export function getOverviewPayload() {
  return {
    project: 'Galactic-Currency',
    version: '5.0.0-eternalforge',
    description: 'Universal digital currency for the galaxy',
    sub_brand: 'AetherNova Forge · OmniGenesis AI · Galactic Currency Network',
    author: 'KOSASIH',
    origin: 'Cijoho, Kuningan, West Java, Indonesia',
    total_currencies: 1000,
    families: 10,
    powered_by: 'AGI Nexus + Quantum Blockchain + Neural Consensus',
    endpoints: [
      '/api/currencies',
      '/api/agi/status',
      '/api/agi/optimise',
      '/api/quantum/status',
      '/api/quantum/verify',
      '/api/consensus/status',
      '/api/market/forecast',
      '/api/market/live',
      '/api/market/arbitrage',
      '/api/blockchain/status',
      '/api/tx/send',
      '/api/aegis/audit',
      '/api/chronicles',
      '/api/health',
    ],
  };
}

export function getCurrenciesPayload(opts?: { family?: string; q?: string; limit?: number; offset?: number }) {
  const all = getAll1000Currencies();
  let filtered = all;

  if (opts?.family && opts.family !== 'all') {
    const famLower = opts.family.toLowerCase();
    filtered = filtered.filter(
      (c) => String(c.familyId) === famLower || c.family.toLowerCase().includes(famLower)
    );
  }

  if (opts?.q) {
    const q = opts.q.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(
        (c) =>
          c.symbol.toLowerCase().includes(q) ||
          c.name.toLowerCase().includes(q) ||
          c.civilization.toLowerCase().includes(q) ||
          c.backing.toLowerCase().includes(q)
      );
    }
  }

  const offset = Math.max(0, Number(opts?.offset ?? 0));
  const limit = Math.min(200, Math.max(1, Number(opts?.limit ?? 50)));
  const items = filtered.slice(offset, offset + limit);

  return {
    project: 'Galactic-Currency',
    total: all.length,
    filtered_total: filtered.length,
    shown: items.length,
    offset,
    limit,
    families: CURRENCY_FAMILIES.map((f) => ({
      id: f.id,
      key: f.key,
      name: f.name,
      description: f.description,
      count: 100,
    })),
    currencies: items,
  };
}

export function getAgiStatusPayload() {
  return {
    project: 'Galactic-Currency',
    layer: '02. GALACTIC BRAIN',
    status: 'HYPER_MODE_GOD_LOCK_ACTIVE',
    mode: 'HYPER Mode',
    safeguard: 'God Lock Safeguard Active',
    consciousness_level: agiSingleton.consciousnessLevel,
    intelligence_quotient: agiSingleton.iq,
    knowledge_domains: agiSingleton.knowledgeDomains,
    attention_efficiency_pct: agiSingleton.attentionEfficiencyPct,
    version: agiSingleton.version,
    active_goals: 5,
    self_iterations: agiSingleton.iterations,
    modules: [
      'AGI Nexus Engine',
      'Singularity Mirror',
      'PsiWave Predictor (HYPER Mode)',
      'EternalEcho AGI',
      'Autonomous Trading AI',
      'Quantum-AI Bridge (1024 Qubits)',
      'Neural Consensus (100M Galactic Citizens)',
      'MorphicField Chain',
    ],
  };
}

export function runAgiOptimisePayload(cycles = 100) {
  const result = agiSingleton.selfOptimise({ cycles });
  return {
    project: 'Galactic-Currency',
    status: 'OPTIMISATION_COMPLETE',
    consciousness_level: result.consciousnessLevel,
    intelligence_quotient: result.iq,
    knowledge_domains: result.knowledgeDomains,
    self_iterations: result.iterations,
    cycles_run: result.cyclesRun,
    attention_efficiency_pct: result.attentionEfficiencyPct,
    god_lock_verified: result.godLockVerified,
    optimisation_hash: result.optimisationHash,
  };
}

export function getQuantumStatusPayload() {
  const kp = quantumSingleton.generateEntangledKeypair();
  return {
    status: 'QUANTUM_ENTANGLEMENT_ACTIVE',
    qubits: quantumSingleton.qubits,
    fidelity: quantumSingleton.fidelity,
    chsh_parameter: kp.chshParameter,
    active_entanglements: 1000000,
    bell_states: ['|Phi+>', '|Phi->', '|Psi+>', '|Psi->'],
    post_quantum_algo: kp.algorithm,
    sample_public_id: kp.publicId,
    version: '5.0.0-quantum',
  };
}

export function getConsensusStatusPayload() {
  return {
    status: 'NEURAL_CONSENSUS_ACTIVE',
    protocol: 'NeuralConsensusProtocol + MorphicFieldChain',
    attention_layers: 12,
    attention_heads: 16,
    registered_citizens: 100003160,
    active_validators: 100000000,
    finality_threshold: 0.67,
    avg_finality_ms: 0.8,
    zero_conflict: true,
    version: '5.0.0-neural',
  };
}

export function getMarketForecastPayload(symbol = 'GCU', horizonYears = 10) {
  const sym = symbol.toUpperCase();
  const safeHorizon = Math.min(50, Math.max(1, Math.round(Number(horizonYears) || 10)));
  const registryItem = getAll1000Currencies().find((c) => c.symbol.toUpperCase() === sym);
  const basePrice = registryItem ? Math.max(0.0001, registryItem.priceGcu) : 1.0;
  const sigma = sym === 'GCU' ? 0.12 : 0.16;

  const hourBucket = Math.floor(Date.now() / 1000 / 3600);
  const digest = crypto.createHash('sha256').update(`${sym}:${safeHorizon}:${hourBucket}`).digest();
  const u1 = Math.max(digest.readUInt32BE(0) / 0xffffffff, 1e-12);
  const u2 = digest.readUInt32BE(4) / 0xffffffff;
  const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(6.283185307179586 * u2);

  const driftAnnual = Math.max(0.04, (0.11 + z0 * 0.028) * (agiSingleton.consciousnessLevel / 10));
  const currentYear = new Date().getFullYear();
  const trajectory: ForecastHorizonPoint[] = [];

  for (let t = 0; t <= safeHorizon; t++) {
    const meanFactor = Math.exp(driftAnnual * t);
    const dispersion = sigma * Math.sqrt(Math.max(0.15, t));
    trajectory.push({
      step: t,
      year: currentYear + t,
      medianGcu: Number((basePrice * meanFactor).toFixed(4)),
      lowP10: Number((basePrice * Math.exp(driftAnnual * t - 1.2816 * dispersion)).toFixed(4)),
      highP90: Number((basePrice * Math.exp(driftAnnual * t + 1.2816 * dispersion)).toFixed(4)),
    });
  }

  const terminal = trajectory[trajectory.length - 1];
  const predictedReturnPct = ((terminal.medianGcu - basePrice) / basePrice) * 100;
  const annualizedCagrPct = (Math.pow(terminal.medianGcu / basePrice, 1 / safeHorizon) - 1) * 100;
  const sharpeHarmony = Number(((driftAnnual - 0.02) / sigma).toFixed(2));

  return {
    symbol: sym,
    base_price_gcu: basePrice,
    horizon_years: safeHorizon,
    predicted_return_pct: Number(predictedReturnPct.toFixed(2)),
    annualized_cagr_pct: Number(annualizedCagrPct.toFixed(2)),
    sharpe_harmony: sharpeHarmony,
    confidence: Number(Math.min(0.995, (agiSingleton.consciousnessLevel / 10) * 0.99).toFixed(4)),
    signal: annualizedCagrPct >= 11 ? 'STRONG_BUY' : annualizedCagrPct >= 5 ? 'BUY' : 'HOLD',
    agi_iq: agiSingleton.iq,
    powered_by: 'AGI Nexus v5.0 · Singularity Mirror · PsiWave HYPER',
    key_drivers: [
      'Multi-civilization Cijoho-to-Galaxy adoption velocity',
      '1,000 Tani Langit energy-rice productive backing',
      'Neural Consensus zero-waste finality (0.8 ms avg)',
      'Autonomous Trading AI cross-family liquidity balancing',
    ],
    trajectory,
    forecast_hash: crypto
      .createHash('sha256')
      .update(`${sym}:${predictedReturnPct.toFixed(4)}:${safeHorizon}:${hourBucket}`)
      .digest('hex')
      .slice(0, 16)
      .toUpperCase(),
  };
}

export async function getArbitragePayload() {
  const live = await getLiveMarketPayload();
  const prices = ('live_anchored_prices' in live.body ? live.body.live_anchored_prices : []) as LiveAnchoredPrice[];
  const opportunities = agiSingleton.detectCrossArbitrage(prices);
  return {
    project: 'Galactic-Currency',
    engine: 'Autonomous Trading AI + EternalEcho AGI',
    scanned_pairs: prices.length,
    opportunities,
    source: 'source' in live.body ? live.body.source : 'CoinGecko public API',
    generated_at: new Date().toISOString(),
  };
}

export function getBlockchainStatusPayload() {
  return {
    chain_id: process.env.GALACTIC_CHAIN_ID || 'galactic-mainnet',
    phase: 'Phase 5 EternalForge',
    version: '5.0.0-quantum',
    height: 1000000,
    tps: 1000000,
    consensus: 'NeuralConsensus + MorphicField',
    finality_ms: 0.8,
    zk_proofs: 'ZK-STARK',
    hash_algo: 'SHA3-512',
    aegis_layers: 6,
    valid: true,
  };
}

export function getHealthPayload() {
  return {
    project: 'Galactic-Currency',
    founder: 'KOSASIH — Node 001 — Cijoho, Kuningan, West Java, Indonesia',
    status: 'GALACTIC_SYSTEMS_OPERATIONAL',
    agi: 'HYPER_MODE_GOD_LOCK',
    agi_iq: agiSingleton.iq,
    quantum: 'ENTANGLED_1024_QUBITS',
    consensus: '100M_GALACTIC_CITIZENS_HARMONY',
    blockchain: 'VALID',
    tani_langit_towers: 1000,
    citizens_online: 100003160,
    world_heart_score: 88,
    harmony_radar_pct: 94.2,
    currencies_registered: 1000,
    chronicles_recorded: serverChronicles.length,
    timestamp: Date.now() / 1000,
    uptime: 'ETERNAL',
  };
}

export function executeTxSendPayload(input: { from?: string; to?: string; amountGcu?: number }) {
  const from = (input.from || 'KOSASIH (Founder · Node 001)').trim().slice(0, 120);
  const to = (input.to || 'Citizen Ahmad · Cijoho 001').trim().slice(0, 120);
  const amountGcu = Math.max(0.01, Math.min(1_000_000, Number(input.amountGcu) || 0.1));
  const issuedAt = new Date().toISOString();
  const payload = `${from}|${to}|${amountGcu}|${issuedAt}`;
  const proof = quantumSingleton.computeZkStarkProof(payload);
  const txHash = `0xGCU_${proof.commitment.slice(2, 16)}`;

  verifiedProofRegistry.set(proof.starkProof, {
    payload,
    commitment: proof.commitment,
    merkleRoot: proof.merkleRoot,
    starkProof: proof.starkProof,
    issuedAt,
  });

  const receipt = {
    txHash,
    from,
    to,
    amountGcu: Number(amountGcu.toFixed(4)),
    finalityMs: Number((0.42 + (crypto.randomBytes(1)[0] / 255) * 0.36).toFixed(2)),
    zkProof: proof.starkProof,
    commitment: proof.commitment,
    merkleRoot: proof.merkleRoot,
    bitsOfSecurity: proof.bitsOfSecurity,
    timestamp: new Date().toLocaleTimeString(),
    village: 'CIJOHO 001',
  };

  serverChronicles.unshift({
    id: `chr-${Date.now()}`,
    timestamp: receipt.timestamp,
    layer: 'money',
    title: `Sent ${receipt.amountGcu} GCU to ${to}`,
    detail: `Settled in ${receipt.finalityMs} ms via VoidTime Compute with SHA3-512 ZK-STARK proof.`,
    hash: receipt.txHash,
    author: from,
  });
  if (serverChronicles.length > 50) serverChronicles.pop();

  return receipt;
}

export function verifyQuantumProofPayload(input: { starkProof?: string; payload?: string }) {
  const rawProof = (input.starkProof || '').trim();
  if (rawProof && verifiedProofRegistry.has(rawProof)) {
    const rec = verifiedProofRegistry.get(rawProof)!;
    return {
      verified: true,
      registry_match: true,
      stark_proof: rec.starkProof,
      commitment: rec.commitment,
      merkle_root: rec.merkleRoot,
      bits_of_security: 256,
      issued_at: rec.issuedAt,
      protocol: 'AEGIS Layer 03 · ZK-STARK SHA3-512',
    };
  }

  const probeText = (input.payload || rawProof || 'Cijoho-001-Genesis').trim().slice(0, 240);
  const computed = quantumSingleton.computeZkStarkProof(probeText);
  const formatValid = !rawProof || /^ZK-STARK:[A-F0-9]{16,32}$/i.test(rawProof);
  return {
    verified: formatValid && computed.verified,
    registry_match: false,
    stark_proof: rawProof || computed.starkProof,
    commitment: computed.commitment,
    merkle_root: computed.merkleRoot,
    bits_of_security: computed.bitsOfSecurity,
    protocol: 'AEGIS Layer 03 · ZK-STARK SHA3-512 Deterministic Check',
  };
}

export function runAegisAuditPayload(threatVector = 'Shor-4096 Quantum Key Decryption Probe') {
  const cleanThreat = threatVector.trim().slice(0, 200) || 'Generic Anomaly Probe';
  return agiSingleton.auditAnomaly(cleanThreat);
}

export function getChroniclesPayload() {
  const hashAcc = serverChronicles
    .map((c) => c.hash)
    .join('|');
  const merkleRoot = `0xHOLOMERKLE-${crypto.createHash('sha256').update(hashAcc).digest('hex').slice(0, 12).toUpperCase()}`;
  return {
    project: 'Galactic-Currency AKASHA',
    merkle_root: merkleRoot,
    count: serverChronicles.length,
    chronicles: serverChronicles,
  };
}

export function addChroniclePayload(input: { title?: string; detail?: string; author?: string; layer?: ChronicleEvent['layer'] }) {
  const title = (input.title || '').trim().slice(0, 140);
  const detail = (input.detail || '').trim().slice(0, 500);
  if (!title || !detail) {
    return { status: 400, body: { error: 'Both title and detail are required.' } };
  }
  const author = (input.author || 'KOSASIH · Node 001').trim().slice(0, 100);
  const holoHash = `0xAKASHA_${crypto.createHash('sha256').update(`${title}:${detail}:${Date.now()}`).digest('hex').slice(0, 14).toUpperCase()}`;
  const entry: ChronicleEvent = {
    id: `chr-${Date.now()}`,
    timestamp: new Date().toLocaleTimeString(),
    layer: input.layer || 'soul',
    title,
    detail,
    hash: holoHash,
    author,
  };
  serverChronicles.unshift(entry);
  if (serverChronicles.length > 50) serverChronicles.pop();
  return { status: 201, body: entry };
}
