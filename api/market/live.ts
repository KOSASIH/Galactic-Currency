import type { IncomingMessage, ServerResponse } from 'node:http';
import { getLiveMarketPayload } from '../../src/lib/primeApiData.ts';

export default async function handler(req: IncomingMessage & { query?: Record<string, string> }, res: ServerResponse) {
  const url = new URL(req.url || '/', 'http://localhost');
  const symbol = req.query?.symbol ?? url.searchParams.get('symbol') ?? undefined;
  const result = await getLiveMarketPayload(symbol);
  res.statusCode = result.status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(result.body, null, 2));
}
