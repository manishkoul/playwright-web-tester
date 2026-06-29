import { expect, test } from '@playwright/test';

test.describe('EPAM client work navigation', () => {
  test('opens Client Work from Services menu', async ({ page }) => {
    await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });

    const servicesMenu = page.getByRole('link', { name: /^Services$/i });
    await expect(servicesMenu).toBeVisible();
    await servicesMenu.hover();

    const clientWorkLink = page.getByRole('link', { name: /Explore Our Client Work/i });
    await expect(clientWorkLink).toBeVisible();
    await clientWorkLink.click();

    await expect(page.getByText('Client Work', { exact: false })).toBeVisible();
  });
});
