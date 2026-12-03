import type { IncomingMessage, ServerResponse } from 'node:http';
import { verifyQuantumProofPayload } from '../../src/lib/primeApiData.ts';

export default function handler(
  req: IncomingMessage & { query?: Record<string, string>; body?: { starkProof?: string; payload?: string } },
  res: ServerResponse
) {
  const url = new URL(req.url || '/', 'http://localhost');
  const starkProof = req.body?.starkProof ?? req.query?.starkProof ?? undefined;
  const payload = req.body?.payload ?? req.query?.payload ?? undefined;
  const result = verifyQuantumProofPayload({ starkProof, payload });

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(result, null, 2));
}
