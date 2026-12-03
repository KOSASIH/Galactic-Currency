import type { IncomingMessage, ServerResponse } from 'node:http';
import { runAegisAuditPayload } from '../../src/lib/primeApiData.ts';

export default function handler(
  req: IncomingMessage & { query?: Record<string, string>; body?: { threatVector?: string } },
  res: ServerResponse
) {
  const url = new URL(req.url || '/', 'http://localhost');
  const threatVector = req.body?.threatVector ?? req.query?.threatVector ?? undefined;
  const result = runAegisAuditPayload(threatVector);

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(result, null, 2));
}
