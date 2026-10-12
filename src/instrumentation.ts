import type { Instrumentation } from 'next';
import { after } from 'next/server';
import { errorText, reportError } from './lib/monitoring/discord';

export function register() {
  const original = console.error.bind(console);
  console.error = (...values: unknown[]) => {
    original(...values);
    const message = errorText(values);
    // Keep serverless invocations alive until delivery finishes when in a request.
    try { after(async () => { await reportError(message, 'console.error'); }); }
    catch { void reportError(message, 'console.error'); }
  };
}

export const onRequestError: Instrumentation.onRequestError = async (error, request) => {
  await reportError(errorText([error]), 'Next.js server', request.path);
};
