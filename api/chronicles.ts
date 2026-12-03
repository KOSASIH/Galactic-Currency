import type { IncomingMessage, ServerResponse } from 'node:http';
import { addChroniclePayload, getChroniclesPayload } from '../src/lib/primeApiData.ts';

export default function handler(
  req: IncomingMessage & { method?: string; body?: { title?: string; detail?: string; author?: string } },
  res: ServerResponse
) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'POST' && req.body) {
    const result = addChroniclePayload(req.body);
    res.statusCode = result.status;
    res.end(JSON.stringify(result.body, null, 2));
    return;
  }

  res.statusCode = 200;
  res.end(JSON.stringify(getChroniclesPayload(), null, 2));
}
