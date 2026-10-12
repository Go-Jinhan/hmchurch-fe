import { reportError } from '@/lib/monitoring/discord';

export const runtime = 'nodejs';
const MAX_BYTES = 16_384;

export async function POST(request: Request) {
  // This is a public browser receiver. Origin checks are not authentication;
  // the transport also caps delivery per server instance to limit notification spam.
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return new Response(null, { status: 403 });
  }
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return new Response(null, { status: 415 });
  }
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  try {
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > MAX_BYTES) {
        await reader.cancel();
        return new Response(null, { status: 413 });
      }
      chunks.push(value);
    }
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>;
    if (typeof body.message !== 'string' || !body.message.trim() || body.message.length > 3000 ||
        typeof body.path !== 'string' || !body.path.startsWith('/') || body.path.length > 1000) {
      return new Response(null, { status: 400 });
    }
    await reportError(body.message, 'browser (client reported)', body.path);
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 400 });
  } finally { reader.releaseLock(); }
}
