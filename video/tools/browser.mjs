/**
 * Ouvre le plateau dans un Chromium sans tête, à 2× (2160 × 3840), prêt à
 * rendre n'importe quelle sous-image N (0 → 4799, temps = N / 4).
 */
import { chromium } from 'playwright';
import { startServer } from './serve.mjs';

export async function openStage({ scale = 2 } = {}) {
  const server = await startServer(0);
  const browser = await chromium.launch({
    channel: 'chromium',
    args: ['--hide-scrollbars', '--force-color-profile=srgb', '--disable-lcd-text', '--font-render-hinting=none'],
  });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: scale });
  let failure = null;
  page.on('pageerror', (err) => {
    failure = err;
    console.error('page:', err.message);
  });
  await page.goto(`http://127.0.0.1:${server.address().port}/?render`);
  for (let t = 0; t < 300 && !(await page.evaluate(() => window.__ready === true)); t++) {
    if (failure) {
      await browser.close();
      server.close();
      throw failure;
    }
    await page.waitForTimeout(100);
  }
  const cdp = await page.context().newCDPSession(page);
  // sans clip, Page.captureScreenshot rend en pixels CSS (1080 × 1920) malgré le facteur 2 ;
  // avec clip.scale, mêmes pixels que page.screenshot() (vérifié), 5 fois plus vite
  const clip = { x: 0, y: 0, width: 1080, height: 1920, scale };

  return {
    page,
    /** Rend la sous-image N et renvoie le PNG. */
    async capture(N) {
      await page.evaluate((n) => window.__frame(n), N);
      const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true, clip });
      return Buffer.from(data, 'base64');
    },
    async close() {
      await browser.close();
      server.close();
    },
  };
}
