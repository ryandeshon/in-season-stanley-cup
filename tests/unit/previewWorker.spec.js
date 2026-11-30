import { afterEach, expect, it, vi } from 'vitest';
import { registerPreviewWorker } from '@/preview/register';
import { version } from '../../package.json';

const currentUrl = () =>
  new URL(`/arcade-preview-worker.js?v=${version}`, window.location.origin)
    .href;
function worker(controller) {
  const serviceWorker = new EventTarget();
  Object.assign(serviceWorker, {
    controller,
    register: vi.fn().mockResolvedValue({}),
    ready: Promise.resolve({}),
  });
  vi.stubGlobal('navigator', { serviceWorker });
  return serviceWorker;
}
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

it('does not start the new UI while an older worker controls the page', async () => {
  const sw = worker({
    scriptURL: new URL('/arcade-preview-worker.js', window.location.origin)
      .href,
  });
  let started = false;
  const pending = registerPreviewWorker().then(() => {
    started = true;
  });
  await Promise.resolve();
  await Promise.resolve();
  expect(started).toBe(false);
  sw.dispatchEvent(new Event('controllerchange'));
  expect(started).toBe(false);
  sw.controller = { scriptURL: currentUrl() };
  sw.dispatchEvent(new Event('controllerchange'));
  await pending;
  expect(started).toBe(true);
  expect(sw.register).toHaveBeenCalledWith(currentUrl(), {
    scope: '/',
    updateViaCache: 'none',
  });
});
it('starts immediately when the release worker is already controlling', async () => {
  worker({ scriptURL: currentUrl() });
  await expect(registerPreviewWorker()).resolves.toBeUndefined();
});
it('fails closed when the current worker cannot take control', async () => {
  vi.useFakeTimers();
  worker(null);
  const pending = expect(registerPreviewWorker()).rejects.toThrow(
    'Preview could not start'
  );
  await vi.advanceTimersByTimeAsync(10000);
  await pending;
});
