import { chromium } from '@playwright/test';
import * as fs from 'fs';

async function generateDevpostThumbnail() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Set viewport to exact intrinsic size 333x222
  await page.setViewportSize({ width: 333, height: 222 });

  const iconBase64 = fs.readFileSync('demo/icon.png').toString('base64');
  const appHeroBase64 = fs.readFileSync('demo/thumbnail_app_best.png').toString('base64');

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 333px;
        height: 222px;
        background: radial-gradient(circle at 65% 25%, #FFFFFF 0%, #FAF9F5 45%, #F4F1EA 80%, #E8E4DA 100%);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        color: #1C1917;
        overflow: hidden;
        display: flex;
        position: relative;
        -webkit-font-smoothing: antialiased;
      }
      .bg-grid {
        position: absolute;
        inset: 0;
        background-image: 
          linear-gradient(to right, rgba(191, 62, 33, 0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(191, 62, 33, 0.04) 1px, transparent 1px);
        background-size: 16px 16px;
      }
      .left-col {
        width: 60%;
        height: 100%;
        padding: 16px 8px 16px 18px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        z-index: 10;
      }
      .brand-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .brand-icon {
        width: 28px;
        height: 28px;
        border-radius: 7px;
        box-shadow: 0 3px 8px rgba(191, 62, 33, 0.25);
      }
      .brand-text {
        font-size: 17px;
        font-weight: 800;
        letter-spacing: -0.03em;
        line-height: 1;
      }
      .brand-text span { color: #BF3E21; }
      .pill {
        font-size: 7px;
        font-weight: 800;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #BF3E21;
        background: rgba(191, 62, 33, 0.08);
        border: 1px solid rgba(191, 62, 33, 0.25);
        padding: 2px 6px;
        border-radius: 9999px;
        width: fit-content;
        margin-top: 5px;
      }
      .headline {
        font-size: 17px;
        font-weight: 900;
        line-height: 1.15;
        letter-spacing: -0.03em;
        margin-top: 6px;
      }
      .headline-accent {
        background: linear-gradient(135deg, #BF3E21 0%, #D97706 70%, #E05A38 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .badge-escrow {
        background: #FFFFFF;
        border: 1px solid #0070BA;
        border-radius: 6px;
        padding: 4px 7px;
        box-shadow: 0 2px 6px rgba(0, 112, 186, 0.15);
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 9px;
        font-weight: 800;
        color: #0070BA;
        width: fit-content;
      }
      .tagline-footer {
        font-size: 8.5px;
        font-weight: 700;
        color: #047857;
        display: flex;
        align-items: center;
        gap: 3px;
      }
      .right-col {
        width: 40%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        z-index: 10;
        padding-right: 6px;
      }
      .phone-frame {
        width: 108px;
        height: 195px;
        border-radius: 16px;
        border: 2px solid #D6D3D1;
        box-shadow: 0 10px 25px -4px rgba(28, 25, 23, 0.3), 0 4px 10px rgba(191, 62, 33, 0.15);
        overflow: hidden;
        background: #FFFFFF;
        transform: rotate(2deg);
      }
      .phone-frame img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    </style>
  </head>
  <body>
    <div class="bg-grid"></div>
    <div class="left-col">
      <div>
        <div class="brand-row">
          <img class="brand-icon" src="data:image/png;base64,${iconBase64}" />
          <div class="brand-text">Bite<span>Pass</span></div>
        </div>
        <div class="pill">THE CULINARY FAST PASS</div>
        <h1 class="headline">
          The 1-Tap Lunch<br />
          <span class="headline-accent">That Orders Itself.</span>
        </h1>
      </div>
      <div>
        <div class="badge-escrow">
          <span>⚡</span> $0 Charged Until Pickup
        </div>
        <div class="tagline-footer" style="margin-top: 5px;">
          <span>✓</span> 0-Second Line Wait &middot; Cubby Pickup
        </div>
      </div>
    </div>
    <div class="right-col">
      <div class="phone-frame">
        <img src="data:image/png;base64,${appHeroBase64}" />
      </div>
    </div>
  </body>
  </html>
  `;

  await page.setContent(html, { waitUntil: 'load' });
  await page.screenshot({ path: 'demo/thumbnail.png' });
  console.log('demo/thumbnail.png (333x222) rendered successfully.');

  // Also render 2x retina version (666x444) as backup
  await page.setViewportSize({ width: 666, height: 444 });
  const html2x = html.replace(/width: 333px; height: 222px;/, 'width: 666px; height: 444px; transform: scale(2); transform-origin: top left;');
  await page.setContent(html2x, { waitUntil: 'load' });
  await page.screenshot({ path: 'demo/thumbnail_2x.png' });
  console.log('demo/thumbnail_2x.png (666x444) rendered successfully.');

  await browser.close();
}

generateDevpostThumbnail().catch(err => {
  console.error('Error generating Devpost thumbnail:', err);
  process.exit(1);
});
