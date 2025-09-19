const { test, expect } = require('@playwright/test');

test.describe('Flash Card App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load the flash card app', async ({ page }) => {
    await expect(page).toHaveTitle('Coding Interview Flash Cards');
    await expect(page.locator('h1')).toContainText('Coding Interview Flash Cards');
  });

  test('should display first question', async ({ page }) => {
    const questionTitle = page.locator('#question-title');
    await expect(questionTitle).toBeVisible();
    await expect(questionTitle).not.toBeEmpty();
  });

  test('should flip card when clicked', async ({ page }) => {
    const flashCard = page.locator('#flash-card');

    // Initially not flipped
    await expect(flashCard).not.toHaveClass(/flipped/);

    // Click to flip
    await flashCard.click();
    await expect(flashCard).toHaveClass(/flipped/);

    // Click to flip back
    await flashCard.click();
    await expect(flashCard).not.toHaveClass(/flipped/);
  });

  test('should navigate between questions', async ({ page }) => {
    const questionTitle = page.locator('#question-title');
    const nextBtn = page.locator('#next-btn');
    const prevBtn = page.locator('#prev-btn');

    // Get initial question
    const firstQuestion = await questionTitle.textContent();

    // Navigate to next question
    await nextBtn.click();
    const secondQuestion = await questionTitle.textContent();
    expect(firstQuestion).not.toBe(secondQuestion);

    // Navigate back to first question
    await prevBtn.click();
    const backToFirst = await questionTitle.textContent();
    expect(backToFirst).toBe(firstQuestion);
  });

  test('should disable previous button on first question', async ({ page }) => {
    const prevBtn = page.locator('#prev-btn');
    await expect(prevBtn).toBeDisabled();
  });

  test('should update progress indicator', async ({ page }) => {
    const progress = page.locator('#progress');
    const nextBtn = page.locator('#next-btn');

    // Check initial progress
    await expect(progress).toContainText('1 /');

    // Navigate to next question
    await nextBtn.click();
    await expect(progress).toContainText('2 /');
  });

  test('should navigate with keyboard arrows', async ({ page }) => {
    const questionTitle = page.locator('#question-title');
    const firstQuestion = await questionTitle.textContent();

    // Press right arrow to go to next question
    await page.keyboard.press('ArrowRight');
    const secondQuestion = await questionTitle.textContent();
    expect(firstQuestion).not.toBe(secondQuestion);

    // Press left arrow to go back
    await page.keyboard.press('ArrowLeft');
    const backToFirst = await questionTitle.textContent();
    expect(backToFirst).toBe(firstQuestion);
  });

  test('should flip card with spacebar', async ({ page }) => {
    const flashCard = page.locator('#flash-card');

    // Press spacebar to flip
    await page.keyboard.press(' ');
    await expect(flashCard).toHaveClass(/flipped/);

    // Press spacebar to flip back
    await page.keyboard.press(' ');
    await expect(flashCard).not.toHaveClass(/flipped/);
  });

  test('should display methodology and complexity on back', async ({ page }) => {
    const flashCard = page.locator('#flash-card');

    // Flip the card
    await flashCard.click();

    // Check back content is visible
    const methodology = page.locator('#methodology');
    const timeComplexity = page.locator('#time-complexity');
    const spaceComplexity = page.locator('#space-complexity');

    await expect(methodology).toBeVisible();
    await expect(timeComplexity).toBeVisible();
    await expect(spaceComplexity).toBeVisible();
    await expect(timeComplexity).toContainText('Time:');
    await expect(spaceComplexity).toContainText('Space:');
  });

  test('should navigate using dots', async ({ page }) => {
    const dots = page.locator('.dot');
    const questionTitle = page.locator('#question-title');

    // Click on third dot
    await dots.nth(2).click();

    // Check progress shows question 3
    const progress = page.locator('#progress');
    await expect(progress).toContainText('3 /');

    // Click on first dot to go back
    await dots.nth(0).click();
    await expect(progress).toContainText('1 /');
  });
});