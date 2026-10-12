import { reportBrowserError } from './lib/monitoring/browser';

window.addEventListener('error', event => reportBrowserError(event.error || event.message));
window.addEventListener('unhandledrejection', event => reportBrowserError(event.reason));
const original = console.error.bind(console);
console.error = (...values: unknown[]) => {
  original(...values);
  reportBrowserError(values.find(value => value instanceof Error) ||
    values.filter(value => typeof value === 'string').join(' '));
};
