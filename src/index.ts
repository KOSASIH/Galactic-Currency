import crypto from 'node:crypto';
import express, { Request, Response } from 'express';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.set('json spaces', 2);
app.use(express.json());

app.use((_req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

interface GalacticCurrency {
  symbol: string;
  name: string;
  civilization: string;
  category: string;
  price_gcu: number;
}

interface AnchorConfig {
  coingecko_id: string;
  scale: number;
}

interface CoinGeckoMarketCoin {
  id: string;
  symbol?: string;
  name?: string;
  current_price?: number;
  market_cap?: number;
  price_change_percentage_24h?: number;
  last_updated?: string;
}

const COINGECKO_URL =
  'https://api.coingecko.com/api/v3/coins/markets' +
  '?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false';

const ANCHOR_MAP: Record<string, AnchorConfig> = {
  GCU: { coingecko_id: 'bitcoin', scale: 1 / 60000 },
  ARC: { coingecko_id: 'ethereum', scale: 1 / 40 },
  NEX: { coingecko_id: 'solana', scale: 1 / 8 },
  FLUX: { coingecko_id: 'binancecoin', scale: 1 / 4.5 },
  QBT: { coingecko_id: 'cardano', scale: 1000 },
  DRK: { coingecko_id: 'polkadot', scale: 1000 },
  PSI: { coingecko_id: 'chainlink', scale: 1 },
  NEU: { coingecko_id: 'avalanche-2', scale: 1 },
};

const ORACLE_CACHE_TTL_MS = 300 * 1000; // 5 minutes
const oracleCache: { data: CoinGeckoMarketCoin[] | null; fetchedAt: number } = {
  data: null,
  fetchedAt: 0,
};

const SAMPLE_CURRENCIES: GalacticCurrency[] = [
  { symbol: 'GCU', name: 'Galactic Credit Unit', civilization: 'Universal', category: 'stellar', price_gcu: 1.0 },
  { symbol: 'ARC', name: 'Arcturian Coin', civilization: 'Arcturian', category: 'stellar', price_gcu: 42.5 },
  { symbol: 'NEX', name: 'Nexus Token', civilization: 'Pleiadian', category: 'stellar', price_gcu: 17.3 },
  { symbol: 'VOID', name: 'Void Energy Coin', civilization: 'Universal', category: 'energy', price_gcu: 0.0077 },
  { symbol: 'FLUX', name: 'Flux Capacitor Token', civilization: 'Andromedan', category: 'quantum', price_gcu: 128.9 },
  { symbol: 'QBT', name: 'Qubit Token', civilization: 'Universal', category: 'quantum', price_gcu: 555.0 },
  { symbol: 'DRK', name: 'Dark Matter Coin', civilization: 'Sirian', category: 'energy', price_gcu: 9999.0 },
  { symbol: 'ANT', name: 'Antimatter Token', civilization: 'Universal', category: 'energy', price_gcu: 50000.0 },
  { symbol: 'PSI', name: 'PsiWave Credit', civilization: 'Lyran', category: 'neural', price_gcu: 3.14 },
  { symbol: 'ZRO', name: 'Zero Point Token', civilization: 'Vegan', category: 'energy', price_gcu: 0.001 },
  { symbol: 'NEU', name: 'Neural Credit', civilization: 'Orion', category: 'neural', price_gcu: 21.0 },
  { symbol: 'BIO', name: 'BioToken', civilization: 'AetherNova', category: 'bio', price_gcu: 7.77 },
  { symbol: 'TMP', name: 'Temporal Coin', civilization: 'Universal', category: 'temporal', price_gcu: 365.0 },
  { symbol: 'MRF', name: 'Morphic Field Token', civilization: 'Cassiopeian', category: 'dimensional', price_gcu: 12.0 },
  { symbol: 'HLC', name: 'HoloMemory Crystal Token', civilization: 'Universal', category: 'storage', price_gcu: 88.8 },
  { symbol: 'SNL', name: 'Singularity Mirror Coin', civilization: 'Antarian', category: 'quantum', price_gcu: 1000.0 },
  { symbol: 'ECH', name: 'EternalEcho Token', civilization: 'Universal', category: 'temporal', price_gcu: 999.9 },
  { symbol: 'OMP', name: 'OmniParticle Credit', civilization: 'Universal', category: 'quantum', price_gcu: 77.7 },
  { symbol: 'ANF', name: 'AetherNova Forge Token', civilization: 'AetherNova', category: 'utility', price_gcu: 420.0 },
  { symbol: 'ETH2', name: 'Ether Prime', civilization: 'Zeta Reticulan', category: 'dimensional', price_gcu: 8.8 },
];

const AVAILABLE_ENDPOINTS = [
  '/',
  '/api/currencies',
  '/api/agi/status',
  '/api/quantum/status',
  '/api/consensus/status',
  '/api/market/forecast',
  '/api/market/live',
  '/api/blockchain/status',
  '/api/health',
];

async function fetchLiveMarket(timeoutMs = 8000): Promise<CoinGeckoMarketCoin[] | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(COINGECKO_URL, {
      headers: { 'User-Agent': 'GalacticCurrency/3.1' },
      signal: controller.signal,
    });
    if (!response.ok) return null;
    const json = (await response.json()) as unknown;
    return Array.isArray(json) ? (json as CoinGeckoMarketCoin[]) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function getLiveMarket(force = false): Promise<CoinGeckoMarketCoin[]> {
  const now = Date.now();
  if (!force && oracleCache.data && now - oracleCache.fetchedAt < ORACLE_CACHE_TTL_MS) {
    return oracleCache.data;
  }
  const fresh = await fetchLiveMarket();
  if (fresh) {
    oracleCache.data = fresh;
    oracleCache.fetchedAt = now;
    return fresh;
  }
  return oracleCache.data ?? [];
}

async function getAnchoredPrice(symbol: string) {
  const upper = symbol.toUpperCase();
  const anchor = ANCHOR_MAP[upper];
  if (!anchor) return null;

  const market = await getLiveMarket();
  const coin = market.find((c) => c.id === anchor.coingecko_id);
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
    source: 'coingecko',
  };
}

function deterministicGaussianFromSeed(seedStr: string, mean: number, stdDev: number): number {
  const digest = crypto.createHash('md5').update(seedStr).digest();
  const u1 = Math.max(digest.readUInt32BE(0) / 0xffffffff, 1e-12);
  const u2 = digest.readUInt32BE(4) / 0xffffffff;
  const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  return mean + z0 * stdDev;
}

function boxMullerRandom(mean = 0, stdDev = 1): number {
  const u1 = Math.max(Math.random(), 1e-12);
  const u2 = Math.random();
  const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  return mean + z0 * stdDev;
}

app.get('/', (_req: Request, res: Response) => {
  res.json({
    project: 'Galactic Currency',
    version: '3.0.0-absolute',
    description: 'Universal digital currency for the galaxy',
    author: 'KOSASIH — AetherNova Forge — OmniGenesis AI',
    total_currencies: Number(process.env.GCU_TOTAL_CURRENCIES) || 1000,
    powered_by: 'AGI + Quantum + Neural Consensus',
    endpoints: AVAILABLE_ENDPOINTS.slice(1),
  });
});

app.get('/api/currencies', (_req: Request, res: Response) => {
  res.json({
    currencies: SAMPLE_CURRENCIES,
    total: Number(process.env.GCU_TOTAL_CURRENCIES) || 1000,
    shown: SAMPLE_CURRENCIES.length,
    note: 'Core 20-currency galactic registry snapshot',
  });
});

app.get('/api/currencies/:symbol', (req: Request, res: Response) => {
  const sym = String(req.params.symbol || '').toUpperCase();
  const match = SAMPLE_CURRENCIES.find((c) => c.symbol === sym);
  if (!match) {
    res.status(404).json({ error: `Currency '${sym}' not found` });
    return;
  }

  res.json({
    ...match,
    volume_24h: 1e6 + Math.random() * (1e9 - 1e6),
    change_24h_pct: boxMullerRandom(0, 3),
    market_cap: match.price_gcu * 1e9,
  });
});

app.get('/api/agi/status', (_req: Request, res: Response) => {
  res.json({
    status: 'ABSOLUTE_INTELLIGENCE_ACTIVE',
    consciousness_level: Number(process.env.AGI_CONSCIOUSNESS_LEVEL) || 9.9,
    intelligence_quotient: 10000.0,
    knowledge_domains: 10000,
    version: '3.0.0-agi',
    active_goals: 5,
    self_iterations: 1000000,
    technologies: [
      'VoidTime Compute',
      'NeuroQuantum Entangler',
      'EtherBio Symbiont',
      'Singularity Mirror',
      'EternalEcho AGI',
    ],
  });
});

app.get('/api/quantum/status', (_req: Request, res: Response) => {
  res.json({
    status: 'QUANTUM_ENTANGLEMENT_ACTIVE',
    qubits: Number(process.env.QUANTUM_QUBITS) || 1024,
    fidelity: 0.9999,
    active_entanglements: 1000000,
    bell_states: ['|Phi+>', '|Phi->', '|Psi+>', '|Psi->'],
    post_quantum_algo: 'CRYSTALS-Kyber-1024',
    version: '3.0.0-quantum',
  });
});

app.get('/api/consensus/status', (_req: Request, res: Response) => {
  res.json({
    status: 'NEURAL_CONSENSUS_ACTIVE',
    protocol: 'NeuralConsensusProtocol',
    attention_layers: 12,
    attention_heads: 16,
    registered_validators: 10000,
    active_validators: 9987,
    finality_threshold: 0.67,
    avg_finality_ms: 12.3,
    version: '3.0.0-neural',
  });
});

app.get('/api/market/forecast', (req: Request, res: Response) => {
  const rawSym = typeof req.query.symbol === 'string' ? req.query.symbol : 'GCU';
  const sym = rawSym.toUpperCase();
  const hourBucket = Math.floor(Date.now() / 1000 / 3600);
  const ret = deterministicGaussianFromSeed(`${sym}${hourBucket}`, 35, 8);

  res.json({
    symbol: sym,
    predicted_return_pct: Number(ret.toFixed(4)),
    horizon: '1 galactic year',
    confidence: 0.99,
    signal: ret > 20 ? 'STRONG_BUY' : ret > 5 ? 'BUY' : 'HOLD',
    powered_by: 'AGI Nexus v3.0.0',
    key_drivers: [
      'Multi-civilization adoption',
      'Quantum consensus expansion',
      'AGI-driven deflation',
    ],
  });
});

app.get('/api/market/live', async (req: Request, res: Response) => {
  const symQuery = typeof req.query.symbol === 'string' ? req.query.symbol : undefined;
  if (symQuery) {
    const sym = symQuery.toUpperCase();
    const result = await getAnchoredPrice(sym);
    if (result) {
      res.json(result);
      return;
    }
    res.status(404).json({
      error: `No live anchor for '${sym}'`,
      anchored_symbols: Object.keys(ANCHOR_MAP),
    });
    return;
  }

  const settled = await Promise.all(Object.keys(ANCHOR_MAP).map((s) => getAnchoredPrice(s)));
  const results = settled.filter((r): r is NonNullable<typeof r> => r !== null);

  res.json({
    live_anchored_prices: results,
    count: results.length,
    source: 'CoinGecko public API',
    cache_ttl_seconds: ORACLE_CACHE_TTL_MS / 1000,
    note: 'A subset of galactic currencies are price-anchored to real crypto markets.',
  });
});

app.get('/api/blockchain/status', (_req: Request, res: Response) => {
  res.json({
    chain_id: process.env.GALACTIC_CHAIN_ID || 'galactic-mainnet',
    version: '3.0.0-quantum',
    height: 1000000,
    tps: 1000000,
    consensus: 'NeuralConsensus',
    finality_ms: 12.3,
    zk_proofs: 'ZK-STARK',
    hash_algo: 'SHA3-512',
    valid: true,
  });
});

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'GALACTIC_SYSTEMS_OPERATIONAL',
    agi: 'ACTIVE',
    quantum: 'ENTANGLED',
    consensus: 'FINALIZED',
    blockchain: 'VALID',
    currencies_registered: Number(process.env.GCU_TOTAL_CURRENCIES) || 1000,
    timestamp: Date.now() / 1000,
    uptime: 'ETERNAL',
  });
});

// Stubbed legacy routes from secondary services/docs
app.get('/exchange', (_req: Request, res: Response) => {
  res.status(501).json({ error: 'Not yet migrated' });
});
app.get('/wallet/balance', (_req: Request, res: Response) => {
  res.status(501).json({ error: 'Not yet migrated' });
});
app.post('/transactions/create', (_req: Request, res: Response) => {
  res.status(501).json({ error: 'Not yet migrated' });
});
app.get('/transactions/status', (_req: Request, res: Response) => {
  res.status(501).json({ error: 'Not yet migrated' });
});

app.use((req: Request, res: Response) => {
  const normalizedPath = req.path.replace(/\/+$/, '') || '/';
  res.status(404).json({
    error: `Endpoint '${normalizedPath}' not found`,
    available_endpoints: AVAILABLE_ENDPOINTS,
  });
});

app.listen(PORT, HOST, () => {
  console.log(`Galactic Currency API listening on http://${HOST}:${PORT}`);
});
