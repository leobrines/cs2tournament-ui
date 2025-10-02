import { test, expect } from '@playwright/test';

test.describe('CS2 Tournament Platform - Complete User Journey', () => {
  test('Complete user journey from landing to tournament registration', async ({ page }) => {
    // 1. User visits landing page
    await page.goto('/');
    
    // Verify landing page loads
    await expect(page).toHaveTitle(/CS2 Tournament Platform/);
    await expect(page.locator('h1')).toContainText('CS2 Tournament Platform');
    await expect(page.locator('text=Login with Steam')).toBeVisible();
    await expect(page.locator('text=View Tournaments')).toBeVisible();

    // 2. User clicks "View Tournaments" (without authentication)
    await page.click('text=View Tournaments');
    
    // Should redirect to tournaments page
    await expect(page).toHaveURL('/tournaments');
    await expect(page.locator('h1')).toContainText('Tournaments');

    // 3. User sees tournament list
    await expect(page.locator('[data-testid="tournament-card"]')).toHaveCount(10); // Mock data has 10 tournaments
    
    // Verify tournament cards show required information
    const firstTournamentCard = page.locator('[data-testid="tournament-card"]').first();
    await expect(firstTournamentCard.locator('[data-testid="tournament-name"]')).toBeVisible();
    await expect(firstTournamentCard.locator('[data-testid="tournament-map"]')).toBeVisible();
    await expect(firstTournamentCard.locator('[data-testid="tournament-status"]')).toBeVisible();
    await expect(firstTournamentCard.locator('[data-testid="tournament-players"]')).toBeVisible();

    // 4. User clicks on a tournament to view details
    await firstTournamentCard.click();
    
    // Should navigate to tournament detail page
    await expect(page).toHaveURL(/\/tournaments\/[a-zA-Z0-9]+/);
    await expect(page.locator('[data-testid="tournament-details"]')).toBeVisible();
    
    // Verify tournament details are displayed
    await expect(page.locator('[data-testid="tournament-name"]')).toBeVisible();
    await expect(page.locator('[data-testid="tournament-map"]')).toBeVisible();
    await expect(page.locator('[data-testid="tournament-description"]')).toBeVisible();
    await expect(page.locator('[data-testid="tournament-dates"]')).toBeVisible();
    await expect(page.locator('[data-testid="tournament-players"]')).toBeVisible();

    // 5. User tries to register without authentication
    const registerButton = page.locator('[data-testid="register-button"]');
    await expect(registerButton).toBeVisible();
    await registerButton.click();
    
    // Should show authentication required message
    await expect(page.locator('[data-testid="auth-required-message"]')).toBeVisible();
    await expect(page.locator('text=Please login to register for tournaments')).toBeVisible();

    // 6. User clicks "Login with Steam"
    await page.click('text=Login with Steam');
    
    // Should redirect to Steam authentication
    await expect(page).toHaveURL(/steamcommunity\.com\/openid\/login/);
    
    // Mock Steam authentication success
    await page.goto('/api/auth/callback/steam?code=mock_code&state=mock_state');
    
    // Should redirect back to application
    await expect(page).toHaveURL('/');
    
    // 7. User is now authenticated, navigate back to tournaments
    await page.goto('/tournaments');
    
    // User should see their profile information
    await expect(page.locator('[data-testid="user-profile"]')).toBeVisible();
    await expect(page.locator('[data-testid="user-name"]')).toBeVisible();

    // 8. User clicks on tournament again
    await page.locator('[data-testid="tournament-card"]').first().click();
    
    // Register button should now be enabled
    await expect(page.locator('[data-testid="register-button"]')).toBeEnabled();
    await page.locator('[data-testid="register-button"]').click();
    
    // Should show success message
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
    await expect(page.locator('text=Successfully registered for tournament')).toBeVisible();

    // 9. User navigates to dashboard
    await page.click('[data-testid="dashboard-link"]');
    
    // Should show user dashboard
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('h1')).toContainText('My Dashboard');
    
    // Should show the registration
    await expect(page.locator('[data-testid="registration-item"]')).toHaveCount(1);
    await expect(page.locator('[data-testid="registration-status"]')).toContainText('CONFIRMED');

    // 10. User can unregister from tournament
    await page.locator('[data-testid="unregister-button"]').click();
    
    // Should show confirmation dialog
    await expect(page.locator('[data-testid="unregister-confirmation"]')).toBeVisible();
    await page.locator('[data-testid="confirm-unregister"]').click();
    
    // Should show success message
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
    await expect(page.locator('text=Successfully unregistered from tournament')).toBeVisible();
    
    // Registration should be removed from dashboard
    await expect(page.locator('[data-testid="registration-item"]')).toHaveCount(0);
  });

  test('Mobile responsiveness', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    await page.goto('/');
    
    // Verify mobile layout
    await expect(page.locator('h1')).toContainText('CS2 Tournament Platform');
    await expect(page.locator('text=Login with Steam')).toBeVisible();
    
    // Test mobile navigation
    await page.click('text=View Tournaments');
    await expect(page).toHaveURL('/tournaments');
    
    // Verify mobile tournament cards
    await expect(page.locator('[data-testid="tournament-card"]')).toBeVisible();
    
    // Test mobile tournament details
    await page.locator('[data-testid="tournament-card"]').first().click();
    await expect(page.locator('[data-testid="tournament-details"]')).toBeVisible();
  });

  test('Accessibility - Keyboard navigation', async ({ page }) => {
    await page.goto('/');
    
    // Test keyboard navigation
    await page.keyboard.press('Tab');
    await expect(page.locator('text=Login with Steam')).toBeFocused();
    
    await page.keyboard.press('Tab');
    await expect(page.locator('text=View Tournaments')).toBeFocused();
    
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/tournaments');
    
    // Test tournament card keyboard navigation
    await page.keyboard.press('Tab');
    await expect(page.locator('[data-testid="tournament-card"]').first()).toBeFocused();
    
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/tournaments\/[a-zA-Z0-9]+/);
  });

  test('Error handling', async ({ page }) => {
    // Test 404 page
    await page.goto('/non-existent-page');
    await expect(page.locator('text=404')).toBeVisible();
    await expect(page.locator('text=Page not found')).toBeVisible();
    
    // Test invalid tournament ID
    await page.goto('/tournaments/invalid-id');
    await expect(page.locator('text=Tournament not found')).toBeVisible();
    
    // Test API error handling
    await page.goto('/api/tournaments');
    const response = await page.waitForResponse('/api/tournaments');
    expect(response.status()).toBe(200);
  });
});
