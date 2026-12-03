import type { IncomingMessage, ServerResponse } from 'node:http';
import { executeTxSendPayload } from '../../src/lib/primeApiData.ts';

export default function handler(
  req: IncomingMessage & { query?: Record<string, string>; body?: { from?: string; to?: string; amountGcu?: number } },
  res: ServerResponse
) {
  const url = new URL(req.url || '/', 'http://localhost');
  const from = req.body?.from ?? req.query?.from ?? undefined;
  const to = req.body?.to ?? req.query?.to ?? undefined;
  const amountGcu = Number(req.body?.amountGcu ?? req.query?.amountGcu ?? 0.1);
  const receipt = executeTxSendPayload({ from, to, amountGcu });

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(receipt, null, 2));
}
