import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const root = 'dist/limadoorway/browser';
const server = createServer(async (req, res) => {
  const path = req.url.split('?')[0];
  const file = path === '/' ? '/index.html' : path;
  if (file.includes('..')) return res.end();
  try {
    let content = await readFile(root + file);
    res.setHeader(
      'Content-Type',
      {
        js: 'text/javascript',
        css: 'text/css',
        html: 'text/html',
        svg: 'image/svg+xml',
        jpg: 'image/jpeg',
        woff2: 'font/woff2',
      }[file.split('.').pop()] || 'text/plain',
    );
    res.end(content);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on('pageerror', (e) => {
    console.log(e);
    errors.push(e);
  });
  page.on('console', (m) => {
    if (m.type() === 'error') console.log(m.text());
  });
  await page.goto('http://127.0.0.1:' + server.address().port + '/#contacto');
  await page.waitForSelector('#form');
  await page.waitForTimeout(500);
  assert.ok(await page.locator('#contacto').evaluate((e) => e.getBoundingClientRect().top < 150));
  assert.equal(await page.locator('.reveal-pending, .reveal-enter').count(), 0);
  assert.doesNotMatch(await page.innerText('body'), /Invalid PrimeUI License/i);
  assert.equal(await page.locator('.timeline li').count(), 5);
  assert.equal(await page.locator('#programas .plan').count(), 4);
  const switchTo = async (code) => {
    await page.click('button[lang="' + code + '"]');
    await page.waitForSelector(
      'html[lang="' + code + '"] button[lang="' + code + '"][aria-pressed="true"]',
    );
  };
  await switchTo('en');
  await page.reload();
  await page.waitForSelector('#form');
  assert.equal(await page.getAttribute('html', 'lang'), 'en');
  assert.match(await page.innerText('h1'), /Your success in Peru is our commitment/);
  assert.match(await page.innerText('nav'), /Approach/);
  assert.match(await page.innerText('#servicios'), /Market assessment/);
  assert.match(await page.innerText('footer'), /All rights reserved/);
  await switchTo('es');
  await page.locator('h1').filter({ hasText: 'Su éxito' }).waitFor();
  for (const width of [1482, 1440, 1120, 1024, 768, 360]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    if (width === 1440 || width === 360)
      await page.screenshot({ path: 'dist/hero' + width + '.png' });
    console.log(
      width,
      await page.evaluate(() => [
        document.documentElement.scrollWidth,
        ...[...document.querySelectorAll('section')].map((e) => e.offsetHeight),
      ]),
    );
    if (width === 1482 || width === 360)
      await page.locator('header').screenshot({ path: 'dist/header' + width + '.png' });
    if (width === 1440 || width === 360)
      await page.screenshot({ path: 'dist/screen' + width + '.png', fullPage: true });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
  }
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.screenshot({ path: 'dist/dark.png', fullPage: true });
  await page.click('header button[popovertarget]');
  await page.locator('#mobile-nav a').first().click();
  await page.click('[aria-label="Imagen siguiente"]');
  await page.locator('.scene img.active[src="assets/torres.svg"]').waitFor();
  await page.locator('#sectores').press('ArrowRight');
  await page.locator('.deck .center').filter({ hasText: 'Agroindustria' }).waitFor();
  const deck = page.locator('.deck');
  const center = deck.locator('.center');
  await deck.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  const touch = await page.context().newCDPSession(page);
  await touch.send('Emulation.setTouchEmulationEnabled', { enabled: true });
  const box = await center.boundingBox();
  const point = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  for (const [type, touchPoints] of [
    ['touchStart', [point]],
    ['touchMove', [{ ...point, x: point.x - 105 }]],
    ['touchEnd', []],
  ])
    await touch.send('Input.dispatchTouchEvent', { type, touchPoints });
  await center.filter({ hasText: 'Infraestructura' }).waitFor();
  await touch.send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await touch.detach();
  await page.setViewportSize({ width: 1440, height: 900 });
  await deck.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  const card = await center.boundingBox();
  const x = card.x + card.width / 2,
    y = card.y + card.height / 2;
  for (const [dx, title] of [
    [-120, 'Tecnología'],
    [140, 'Infraestructura'],
    [25, 'Infraestructura'],
  ]) {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + dx, y, { steps: 6 });
    await page.waitForSelector('.deck.dragging');
    await page.mouse.up();
    await center.filter({ hasText: title }).waitFor();
    await page.waitForSelector('.deck:not(.dragging)');
  }
  await page.mouse.click(card.x + card.width + 70, y);
  await center.filter({ hasText: 'Tecnología' }).waitFor();
  await page.setViewportSize({ width: 360, height: 900 });
  await page.locator('#form button').click();
  assert.equal(await page.locator('#form :invalid').count(), 3);
  for (const [key, value] of Object.entries({
    nombre: 'Prueba',
    empresa: 'Ejemplo',
    email: 'demo@example.com',
    pais: 'Perú',
    mensaje: 'Prueba local',
  }))
    await page.fill('#form [name=' + key + ']', value);
  await page.selectOption('#form select', { index: 1 });
  await switchTo('en');
  await page.locator('#form button').filter({ hasText: 'Send request' }).waitFor();
  assert.equal(await page.inputValue('#form [name=nombre]'), 'Prueba');
  assert.equal((await page.innerText('#form option:checked')).trim(), 'Mining');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 360);
  await page.click('header button[popovertarget]');
  await page.locator('#mobile-nav a').filter({ hasText: 'Industries' }).waitFor();
  await page.keyboard.press('Escape');
  let sent;
  await page.route('**/gracias.html', async (route) => {
    assert.equal(route.request().method(), 'POST');
    sent = Object.fromEntries(new URLSearchParams(route.request().postData()));
    await route.fulfill({ path: root + '/gracias.html' });
  });
  await page.click('#form button');
  await page.waitForURL('**/gracias.html');
  await page.locator('h1').filter({ hasText: 'We received your request' }).waitFor();
  await page.click('header button');
  assert.match(await page.innerText('h1'), /Recibimos tu solicitud/);
  console.log(sent);
  assert.equal(sent['form-name'], 'contacto');
  assert.equal(sent.empresa_web, '');
  assert.equal(sent.sector, 'Minería / Mining');
  const motion = await browser.newPage({ reducedMotion: 'no-preference' });
  motion.setDefaultTimeout(4500);
  motion.on('pageerror', (e) => errors.push(e));
  for (const width of [1440, 360]) {
    await motion.setViewportSize({ width, height: 800 });
    await motion.goto('http://127.0.0.1:' + server.address().port + '/?width=' + width);
    await motion.waitForSelector('#programas .plan.reveal-pending', { state: 'attached' });
    assert.equal(await motion.locator('#inicio .reveal-pending').count(), 0);
    const plans = motion.locator('#programas .plan');
    await plans
      .first()
      .evaluate((el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }));
    await motion.waitForSelector('#programas .plan.reveal-enter');
    if (width === 1440) {
      assert.deepEqual(
        await plans.evaluateAll((cards) => cards.map((c) => getComputedStyle(c).animationDelay)),
        ['0s', '0.085s', '0.17s', '0.255s'],
      );
    }
    await plans
      .first()
      .evaluate((el) => Promise.all(el.getAnimations().map((animation) => animation.finished)));
    assert.equal(await plans.first().evaluate((el) => getComputedStyle(el).opacity), '1');
    await motion.locator('#form').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
    await motion.waitForSelector('#form.reveal-enter');
    await plans.first().evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
    assert.equal(await plans.first().evaluate((el) => el.getAnimations().length), 0);
  }
  await motion.close();
  assert.equal(errors.length, 0);
} finally {
  await browser.close();
  server.close();
}
