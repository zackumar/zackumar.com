import type { KVNamespace } from '@cloudflare/workers-types';
import { parseReadings } from '../../app/utils/homelabStatus';

interface Context {
  request: Request;
  env: { HOMELAB?: KVNamespace; HOMELAB_TOKEN?: string };
}

const KEY = 'status';

async function sha256(text: string) {
  const hash = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(text)
  );
  return new Uint8Array(hash).join();
}

export async function onRequestGet({ env }: Context) {
  const status = await env.HOMELAB?.get(KEY);
  if (!status) return new Response('No data yet', { status: 503 });
  return new Response(status, {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=60',
    },
  });
}

export async function onRequestPost({ request, env }: Context) {
  if (!env.HOMELAB || !env.HOMELAB_TOKEN) {
    return new Response('Not set up', { status: 503 });
  }

  // Hashed so the comparison takes the same time however close a guess is.
  const sent = request.headers.get('Authorization') ?? '';
  const expected = `Bearer ${env.HOMELAB_TOKEN}`;
  if ((await sha256(sent)) !== (await sha256(expected))) {
    return new Response('Unauthorized', { status: 401 });
  }

  const readings = parseReadings(await request.json().catch(() => null));
  if (!readings) return new Response('Bad request', { status: 400 });

  await env.HOMELAB.put(
    KEY,
    JSON.stringify({ ...readings, updatedAt: Date.now() })
  );
  return new Response(null, { status: 204 });
}
