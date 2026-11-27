import type { IncomingMessage, ServerResponse } from 'node:http';
import { getCurrenciesPayload } from '../src/lib/primeApiData.ts';

export default function handler(req: IncomingMessage & { query?: Record<string, string> }, res: ServerResponse) {
  const url = new URL(req.url || '/', 'http://localhost');
  const family = req.query?.family ?? url.searchParams.get('family') ?? undefined;
  const q = req.query?.q ?? url.searchParams.get('q') ?? undefined;
  const limit = Number(req.query?.limit ?? url.searchParams.get('limit') ?? 50);
  const offset = Number(req.query?.offset ?? url.searchParams.get('offset') ?? 0);

  const payload = getCurrenciesPayload({ family, q, limit, offset });
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(payload, null, 2));
}
