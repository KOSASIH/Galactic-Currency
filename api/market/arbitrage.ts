import type { IncomingMessage, ServerResponse } from 'node:http';
import { getArbitragePayload } from '../../src/lib/primeApiData.ts';

export default async function handler(_req: IncomingMessage, res: ServerResponse) {
  const payload = await getArbitragePayload();
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(payload, null, 2));
}
