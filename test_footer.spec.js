const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://only.digital/';

test.describe('Footer Tests for only.digital', () => {

  test('should have footer on homepage', async ({ page }) => {
    await page.goto(BASE_URL);

    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
    console.log('✓ Footer is present on homepage');
  });

  test('should have company information in footer', async ({ page }) => {
    await page.goto(BASE_URL);

    const footer = page.locator('footer');
    const footerText = await footer.textContent();

    expect(footerText).toMatch(/ONLY|Digital/i);
    console.log('✓ Company information found in footer');
  });

  test('should have social media links', async ({ page }) => {
    await page.goto(BASE_URL);

    const footer = page.locator('footer');
    const links = await footer.locator('a').all();

    const socialPatterns = ['instagram', 'facebook', 'linkedin', 'telegram', 'vk'];
    let foundSocials = [];

    for (const link of links) {
      const href = await link.getAttribute('href') || '';
      socialPatterns.forEach(pattern => {
        if (href.toLowerCase().includes(pattern)) {
          foundSocials.push(pattern);
        }
      });
    }

    expect(foundSocials.length).toBeGreaterThan(0);
    console.log(`✓ Found social links: ${foundSocials.join(', ')}`);
  });

  test('should have contact email', async ({ page }) => {
    await page.goto(BASE_URL);

    const footer = page.locator('footer');
    const emailLinks = await footer.locator('a[href^="mailto:"]').count();
    const footerText = await footer.textContent();

    expect(emailLinks > 0 || footerText.includes('@')).toBeTruthy();
    console.log('✓ Email contact found in footer');
  });

  test('should have navigation links', async ({ page }) => {
    await page.goto(BASE_URL);

    const footer = page.locator('footer');
    const linksCount = await footer.locator('a').count();

    expect(linksCount).toBeGreaterThanOrEqual(3);
    console.log(`✓ Found ${linksCount} links in footer`);
  });

  test('should have copyright information', async ({ page }) => {
    await page.goto(BASE_URL);

    const footer = page.locator('footer');
    const footerText = await footer.textContent();

    const hasCopyright = /©|copyright|2024|2025|all rights reserved/i.test(footerText);
    expect(hasCopyright).toBeTruthy();
    console.log('✓ Copyright information found in footer');
  });
});
