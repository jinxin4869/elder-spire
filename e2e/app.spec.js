import { expect, test } from '@playwright/test';

function trackRuntimeErrors(page) {
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().includes('favicon')) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  });

  return {
    assertClean() {
      expect(consoleErrors, `Console errors: ${consoleErrors.join('; ')}`).toEqual([]);
      expect(pageErrors, `Uncaught page errors: ${pageErrors.join('; ')}`).toEqual([]);
      expect(failedRequests, `HTTP >= 400 responses: ${failedRequests.join('; ')}`).toEqual([]);
    },
  };
}

async function assertNoHorizontalOverflow(page) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(
    metrics.scrollWidth,
    `Horizontal overflow detected: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`
  ).toBeLessThanOrEqual(metrics.innerWidth + 1);
}

test.describe('ELDER SPIRE E2E Smoke Suite', () => {
  test('first-launch Grand Opening signs investigator ledger and renders Title with 5 scenarios (BGM unmuted)', async ({
    page,
  }) => {
    const errors = trackRuntimeErrors(page);
    await page.goto('/');

    // Grand Opening should auto-display for first-time visitors
    await expect(page.locator('.cinema-overlay')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    // Top bar skip/lang buttons must remain single-line and inside viewport on mobile (#160)
    const topBarButtons = await page.locator('.cinema-letterbox-bar.is-top button').evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { text: el.innerText.trim(), right: r.right, height: r.height, vw: window.innerWidth };
      })
    );
    for (const btn of topBarButtons) {
      expect(btn.right, `Top bar button "${btn.text}" overflows viewport`).toBeLessThanOrEqual(
        btn.vw + 1
      );
      expect(btn.height, `Top bar button "${btn.text}" wrapped vertically`).toBeLessThanOrEqual(42);
    }

    // Advance Cut 1 -> Cut 2 -> Cut 3 (Ledger)
    await page.getByRole('button', { name: /次へ|Next/i }).click();
    await page.getByRole('button', { name: /次へ|Next/i }).click();
    await page.getByRole('button', { name: /次へ|Next/i }).click();
    await page.getByRole('button', { name: /次へ|Next/i }).click();

    const ledgerInput = page.locator('#grand-intro-name');
    await expect(ledgerInput).toBeVisible();
    await ledgerInput.fill('アーカム探索者');
    await page.locator('.ledger-sign-form button[type="submit"]').click();

    // Title screen should now be visible with signed name and all 5 scenarios
    await expect(page.locator('.title-screen')).toBeVisible();
    await expect(page.locator('#player-name')).toHaveValue('アーカム探索者');
    await expect(page.locator('.scenario-card')).toHaveCount(5);
    await expect(page.locator('.class-card')).toHaveCount(5);

    // Switch through all 5 scenarios with real Tone.js BGM unmuted
    for (let i = 1; i < 5; i++) {
      await page.locator('.scenario-card').nth(i).click();
      await expect(page.locator('.scenario-card').nth(i)).toHaveAttribute('aria-checked', 'true');
      await page.waitForTimeout(250);
    }

    await assertNoHorizontalOverflow(page);

    // Every footer button on Title screen must stay inside viewport on mobile (#161)
    const footerButtons = await page.locator('.lifetime-strip button').evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { text: el.innerText.trim(), left: r.left, right: r.right, vw: window.innerWidth };
      })
    );
    expect(footerButtons.length).toBeGreaterThanOrEqual(4);
    for (const btn of footerButtons) {
      expect(btn.left, `Title footer button "${btn.text}" clipped on left`).toBeGreaterThanOrEqual(-1);
      expect(btn.right, `Title footer button "${btn.text}" overflows right edge`).toBeLessThanOrEqual(
        btn.vw + 1
      );
    }

    errors.assertClean();
  });

  test('opens and closes MyPage, Compendium, Titles, Analytics, Guide, and Settings modals cleanly', async ({
    page,
  }) => {
    const errors = trackRuntimeErrors(page);
    await page.addInitScript(() => {
      window.localStorage.setItem('elder_spire_bgm_muted_v1', '1');
      window.localStorage.setItem('elder_spire_grand_intro_v1', 'done');
      window.localStorage.setItem('elder_spire_tutorial_done_v1', '1');
    });

    await page.goto('/');
    await expect(page.locator('.title-screen')).toBeVisible();

    const modalTriggers = [
      page.getByRole('button', { name: /設定|Settings/i }),
      page.getByRole('button', { name: /遊び方|Guide/i }),
      page.getByRole('button', { name: /マイページ|My Page/i }),
      page.getByRole('button', { name: /カード図鑑|Card Compendium/i }),
      page.getByRole('button', { name: /称号|Titles/i }),
      page.getByRole('button', { name: /戦績|Analytics/i }),
    ];

    for (const trigger of modalTriggers) {
      await trigger.first().click();
      await expect(page.locator('.modal-backdrop')).toBeVisible();
      await assertNoHorizontalOverflow(page);
      await page
        .locator('.modal-backdrop')
        .getByRole('button', { name: /閉じる|Close/i })
        .first()
        .click();
      await expect(page.locator('.modal-backdrop')).toHaveCount(0);
    }

    errors.assertClean();
  });

  test('runs battle flow with card hover enemy HP preview, card play, settings speed toggle, and turn end', async ({
    page,
  }) => {
    const errors = trackRuntimeErrors(page);
    await page.addInitScript(() => {
      window.localStorage.setItem('elder_spire_bgm_muted_v1', '1');
      window.localStorage.setItem('elder_spire_grand_intro_v1', 'done');
      window.localStorage.setItem('elder_spire_tutorial_done_v1', '1');
    });

    await page.goto('/');
    await expect(page.locator('.title-screen')).toBeVisible();

    // Start expedition
    await page.locator('.setup-panel button[type="submit"]').click();

    // Skip Scenario Opening motion-comic overlay
    await expect(page.locator('.cinema-overlay')).toBeVisible();
    await page.locator('.cinema-overlay').getByRole('button', { name: /スキップ|Skip/i }).click();

    // Battle screen should now be visible
    await expect(page.locator('.battle-screen')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    // On mobile, in-run header stays compact and interactive tap targets meet >= 30px (#162)
    const isMobile = await page.evaluate(() => window.innerWidth <= 640);
    if (isMobile) {
      const headerHeight = await page
        .locator('.header-bar')
        .evaluate((el) => el.getBoundingClientRect().height);
      expect(headerHeight, 'Mobile battle header height too tall').toBeLessThanOrEqual(122);

      const sanHeight = await page
        .locator('.pill-san-btn')
        .evaluate((el) => el.getBoundingClientRect().height);
      expect(sanHeight, 'Mobile SAN button tap height too small').toBeGreaterThanOrEqual(30);

      const dismissBtn = page.locator('.chapter-dismiss-btn');
      if ((await dismissBtn.count()) > 0) {
        const dismissRect = await dismissBtn.evaluate((el) => el.getBoundingClientRect());
        expect(dismissRect.height).toBeGreaterThanOrEqual(30);
        expect(dismissRect.width).toBeGreaterThanOrEqual(30);
      }
    }

    // Hover a playable attack card (if present) and verify enemy HP preview appears
    const attackCard = page.locator('.hand-card-slot .card-tile.type-attack:not([disabled])').first();
    if ((await attackCard.count()) > 0) {
      await attackCard.hover();
      await expect(page.getByTestId('enemy-hp-preview-chip')).toBeVisible();
      await attackCard.click();
    }

    // Open Settings modal, enable fast animation & reduced motion, and close
    await page.getByRole('button', { name: /設定|Settings/i }).click();
    await expect(page.locator('.settings-modal')).toBeVisible();
    await page.getByRole('radio', { name: /高速|Fast/i }).click();
    await expect(page.locator('.app-shell')).toHaveClass(/is-fast-anim/);
    await page.locator('.settings-modal').getByRole('button', { name: /閉じる|Close/i }).click();

    // End Turn (handles 2-click confirm guard if playable cards remain)
    const endTurnBtn = page.locator('.btn-end-turn');
    await endTurnBtn.click();
    if (await endTurnBtn.evaluate((el) => el.classList.contains('is-confirm-armed'))) {
      await endTurnBtn.click();
    }

    await expect(page.locator('.turn-badge')).toContainText('TURN 2');
    await assertNoHorizontalOverflow(page);
    errors.assertClean();
  });
});
