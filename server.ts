import fs from 'node:fs';
import path from 'node:path';
import express, { Request, Response } from 'express';
import {
  addChroniclePayload,
  executeTxSendPayload,
  getAgiStatusPayload,
  getArbitragePayload,
  getBlockchainStatusPayload,
  getChroniclesPayload,
  getConsensusStatusPayload,
  getCurrenciesPayload,
  getHealthPayload,
  getLiveMarketPayload,
  getMarketForecastPayload,
  getOverviewPayload,
  getQuantumStatusPayload,
  runAegisAuditPayload,
  runAgiOptimisePayload,
  verifyQuantumProofPayload,
} from './src/lib/primeApiData.ts';

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const HOST = '0.0.0.0';
  const isProd = process.env.NODE_ENV === 'production';

  app.set('json spaces', 2);
  app.use(express.json());

  app.use((_req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    next();
  });

  // ── API Routes ───────────────────────────────────────────────────────────────
  app.get('/api', (_req: Request, res: Response) => {
    res.json(getOverviewPayload());
  });

  app.get('/api/currencies', (req: Request, res: Response) => {
    const family = typeof req.query.family === 'string' ? req.query.family : undefined;
    const q = typeof req.query.q === 'string' ? req.query.q : undefined;
    const limit = typeof req.query.limit === 'string' ? Number(req.query.limit) : 50;
    const offset = typeof req.query.offset === 'string' ? Number(req.query.offset) : 0;
    res.json(getCurrenciesPayload({ family, q, limit, offset }));
  });

  app.get('/api/market/live', async (req: Request, res: Response) => {
    const symbol = typeof req.query.symbol === 'string' ? req.query.symbol : undefined;
    const result = await getLiveMarketPayload(symbol);
    res.status(result.status).json(result.body);
  });

  app.get('/api/market/arbitrage', async (_req: Request, res: Response) => {
    res.json(await getArbitragePayload());
  });

  app.get('/api/market/forecast', (req: Request, res: Response) => {
    const symbol = typeof req.query.symbol === 'string' ? req.query.symbol : 'GCU';
    const horizon = typeof req.query.horizon === 'string' ? Number(req.query.horizon) : 10;
    res.json(getMarketForecastPayload(symbol, horizon));
  });

  app.get('/api/agi/status', (_req: Request, res: Response) => {
    res.json(getAgiStatusPayload());
  });

  app.all('/api/agi/optimise', (req: Request, res: Response) => {
    const rawCycles = req.body?.cycles ?? req.query.cycles;
    const cycles = typeof rawCycles === 'number' || typeof rawCycles === 'string' ? Number(rawCycles) : 100;
    res.json(runAgiOptimisePayload(cycles));
  });

  app.get('/api/quantum/status', (_req: Request, res: Response) => {
    res.json(getQuantumStatusPayload());
  });

  app.all('/api/quantum/verify', (req: Request, res: Response) => {
    const starkProof = (req.body?.starkProof ?? req.query.starkProof) as string | undefined;
    const payload = (req.body?.payload ?? req.query.payload) as string | undefined;
    res.json(verifyQuantumProofPayload({ starkProof, payload }));
  });

  app.all('/api/tx/send', (req: Request, res: Response) => {
    const from = (req.body?.from ?? req.query.from) as string | undefined;
    const to = (req.body?.to ?? req.query.to) as string | undefined;
    const amountGcu = Number(req.body?.amountGcu ?? req.query.amountGcu ?? 0.1);
    res.json(executeTxSendPayload({ from, to, amountGcu }));
  });

  app.all('/api/aegis/audit', (req: Request, res: Response) => {
    const threatVector = (req.body?.threatVector ?? req.query.threatVector) as string | undefined;
    res.json(runAegisAuditPayload(threatVector));
  });

  app.get('/api/chronicles', (_req: Request, res: Response) => {
    res.json(getChroniclesPayload());
  });

  app.post('/api/chronicles', (req: Request, res: Response) => {
    const result = addChroniclePayload(req.body || {});
    res.status(result.status).json(result.body);
  });

  app.get('/api/consensus/status', (_req: Request, res: Response) => {
    res.json(getConsensusStatusPayload());
  });

  app.get('/api/blockchain/status', (_req: Request, res: Response) => {
    res.json(getBlockchainStatusPayload());
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json(getHealthPayload());
  });

  // ── Frontend Serving (Vite Dev Middleware or Built Static Dist) ──────────────
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.use((_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build.');
      }
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Galactic-Currency running on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Galactic-Currency server:', err);
  process.exit(1);
});
