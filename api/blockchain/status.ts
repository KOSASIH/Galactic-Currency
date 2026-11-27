import type { IncomingMessage, ServerResponse } from 'node:http';
import { getBlockchainStatusPayload } from '../../src/lib/primeApiData.ts';

export default function handler(_req: IncomingMessage, res: ServerResponse) {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(getBlockchainStatusPayload(), null, 2));
}
