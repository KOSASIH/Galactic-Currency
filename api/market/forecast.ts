import type { IncomingMessage, ServerResponse } from 'node:http';
import { getMarketForecastPayload } from '../../src/lib/primeApiData.ts';

export default function handler(req: IncomingMessage & { query?: Record<string, string> }, res: ServerResponse) {
  const url = new URL(req.url || '/', 'http://localhost');
  const symbol = req.query?.symbol ?? url.searchParams.get('symbol') ?? 'GCU';
  const horizon = Number(req.query?.horizon ?? url.searchParams.get('horizon') ?? 10);
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(getMarketForecastPayload(symbol, horizon), null, 2));
}
