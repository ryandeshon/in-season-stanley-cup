import { version } from '../../package.json';

// Fail closed: a review build must never fall through to the live API.
export async function registerPreviewWorker() {
  if (!('serviceWorker' in navigator))
    throw new Error('This preview requires service worker support.');
  const workerUrl = new URL(
    `/arcade-preview-worker.js?v=${encodeURIComponent(version)}`,
    window.location.origin
  ).href;
  await navigator.serviceWorker.register(workerUrl, {
    scope: '/',
    updateViaCache: 'none',
  });
  await navigator.serviceWorker.ready;
  const isCurrent = () =>
    navigator.serviceWorker.controller?.scriptURL === workerUrl;
  if (!isCurrent()) {
    await new Promise((resolve, reject) => {
      const changed = () => {
        if (!isCurrent()) return;
        clearTimeout(timer);
        navigator.serviceWorker.removeEventListener(
          'controllerchange',
          changed
        );
        resolve();
      };
      const timer = setTimeout(() => {
        navigator.serviceWorker.removeEventListener(
          'controllerchange',
          changed
        );
        reject(new Error('Preview could not start. Please reload.'));
      }, 10000);
      navigator.serviceWorker.addEventListener('controllerchange', changed);
      changed();
    });
  }
}
