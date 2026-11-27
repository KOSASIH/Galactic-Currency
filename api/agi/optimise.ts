import type { IncomingMessage, ServerResponse } from 'node:http';
import { runAgiOptimisePayload } from '../../src/lib/primeApiData.ts';

export default function handler(req: IncomingMessage & { query?: Record<string, string>; body?: { cycles?: number } }, res: ServerResponse) {
  const url = new URL(req.url || '/', 'http://localhost');
  const cycles = Number(req.body?.cycles ?? req.query?.cycles ?? 100);
  const payload = runAgiOptimisePayload(cycles);
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(payload, null, 2));
}
