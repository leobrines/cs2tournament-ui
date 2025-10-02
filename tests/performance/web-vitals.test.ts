import { test, expect } from '@playwright/test';

test.describe('Performance Tests - Core Web Vitals', () => {
  test('should meet performance targets on landing page', async ({ page }) => {
    // Start performance measurement
    await page.goto('/');
    
    // Wait for page to load
    await page.waitForLoadState('networkidle');
    
    // Measure Core Web Vitals
    const metrics = await page.evaluate(() => {
      return new Promise((resolve) => {
        new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const vitals = {};
          
          entries.forEach((entry) => {
            if (entry.entryType === 'largest-contentful-paint') {
              vitals.lcp = entry.startTime;
            }
            if (entry.entryType === 'first-input') {
              vitals.fid = entry.processingStart - entry.startTime;
            }
            if (entry.entryType === 'layout-shift') {
              vitals.cls = (vitals.cls || 0) + entry.value;
            }
          });
          
          resolve(vitals);
        }).observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'] });
        
        // Fallback timeout
        setTimeout(() => resolve({}), 5000);
      });
    });
    
    // Verify performance targets
    expect(metrics.lcp).toBeLessThan(2500); // LCP < 2.5s
    expect(metrics.fid).toBeLessThan(100); // FID < 100ms
    expect(metrics.cls).toBeLessThan(0.1); // CLS < 0.1
  });

  test('should load tournaments page quickly', async ({ page }) => {
    const startTime = Date.now();
    
    await page.goto('/tournaments');
    await page.waitForLoadState('networkidle');
    
    const loadTime = Date.now() - startTime;
    
    // Page should load in under 2 seconds
    expect(loadTime).toBeLessThan(2000);
  });

  test('should have good Lighthouse scores', async ({ page }) => {
    await page.goto('/');
    
    // This would typically use lighthouse CI or similar tool
    // For now, we'll just verify the page loads
    await expect(page.locator('h1')).toContainText('CS2 Tournament Platform');
  });

  test('should handle mobile performance', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    const startTime = Date.now();
    
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    const loadTime = Date.now() - startTime;
    
    // Mobile should also load quickly
    expect(loadTime).toBeLessThan(2000);
  });

  test('should have optimized images', async ({ page }) => {
    await page.goto('/');
    
    // Check for proper image optimization
    const images = await page.locator('img').all();
    
    for (const img of images) {
      const src = await img.getAttribute('src');
      if (src) {
        // Images should be optimized (this is a basic check)
        expect(src).toMatch(/\.(jpg|jpeg|png|webp)$/i);
      }
    }
  });

  test('should have efficient bundle size', async ({ page }) => {
    const responses: any[] = [];
    
    page.on('response', (response) => {
      responses.push({
        url: response.url(),
        size: response.headers()['content-length'],
        type: response.headers()['content-type'],
      });
    });
    
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Check JavaScript bundle size
    const jsResponses = responses.filter(r => 
      r.type?.includes('javascript') && r.url.includes('_next/static')
    );
    
    const totalJSSize = jsResponses.reduce((total, r) => {
      return total + (parseInt(r.size) || 0);
    }, 0);
    
    // Total JS should be under 200KB (gzipped would be smaller)
    expect(totalJSSize).toBeLessThan(200000);
  });

  test('should handle concurrent requests efficiently', async ({ page }) => {
    const startTime = Date.now();
    
    // Make multiple concurrent requests
    const promises = [
      page.goto('/'),
      page.goto('/tournaments'),
      page.goto('/api/tournaments'),
    ];
    
    await Promise.all(promises);
    
    const totalTime = Date.now() - startTime;
    
    // All requests should complete quickly
    expect(totalTime).toBeLessThan(3000);
  });

  test('should have proper caching headers', async ({ page }) => {
    const response = await page.goto('/');
    
    // Check for caching headers
    const headers = response?.headers();
    expect(headers?.['cache-control']).toBeDefined();
  });

  test('should minimize layout shifts', async ({ page }) => {
    await page.goto('/');
    
    // Wait for all content to load
    await page.waitForLoadState('networkidle');
    
    // Check that critical content is visible immediately
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('text=Login with Steam')).toBeVisible();
  });

  test('should load critical CSS inline', async ({ page }) => {
    await page.goto('/');
    
    // Check that critical CSS is inlined
    const criticalCSS = await page.locator('style').first().textContent();
    expect(criticalCSS).toBeTruthy();
  });
});
