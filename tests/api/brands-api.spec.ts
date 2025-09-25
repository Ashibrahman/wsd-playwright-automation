import { test, expect } from '@playwright/test';
import { APIHelper } from '../../src/utils/APIHelper';
import type { BrandsListResponse, Brand } from '../../src/utils/APIHelper';

test.describe('Brands API - Automation', () => {
    let apiHelper: APIHelper;

    test.beforeEach(async ({ request }) => {
        apiHelper = new APIHelper(request);
    });

    test('Verify GET /api/brandsList returns valid response', async () => {
        console.log('Testing Brands API endpoint');
        
        const response = await apiHelper.getBrandsList();
        
        // Basic response validation
        expect(response, 'Response should be defined').toBeDefined();
        expect(response.responseCode, 'Response code should be 200').toBe(200);
        expect(response.brands, 'Brands should be an array').toBeInstanceOf(Array);
        
        console.log(`Response received with ${response.brands.length} brands`);
        console.log('Sample brands:', response.brands.slice(0, 3));
    });

    test('Validate brand object structure and data types', async () => {
        const response = await apiHelper.getBrandsList();
        
        expect(response.brands.length, 'Should have at least one brand').toBeGreaterThan(0);
        
        // Validate first brand object
        const firstBrand = response.brands[0];
        
        expect(typeof firstBrand.id, 'Brand ID should be number').toBe('number');
        expect(typeof firstBrand.brand, 'Brand name should be string').toBe('string');
        expect(firstBrand.id, 'Brand ID should be positive').toBeGreaterThan(0);
        expect(firstBrand.brand.trim(), 'Brand name should not be empty').toBeTruthy();
        
        console.log('Brand object structure validated');
        console.log(`First brand: ID=${firstBrand.id}, Name="${firstBrand.brand}"`);
    });

    test('Verify brands list contains expected data patterns', async () => {
        const response = await apiHelper.getBrandsList();
        const brands = response.brands;
        
        // Check for data consistency
        const brandIds = brands.map((b: Brand) => b.id);
        const uniqueIds = new Set(brandIds);
        
        expect(brandIds.length, 'All brand IDs should be unique').toBe(uniqueIds.size);
        
        // Validate brand names are not empty
        brands.forEach((brand: Brand, index: number) => {
            expect(brand.brand.trim(), `Brand ${index} name should not be empty`).toBeTruthy();
        });
        
        console.log('Data consistency validated');
        console.log(`Total unique brands: ${uniqueIds.size}`);
    });

    test('Test brand search functionality', async () => {
        // Search for brands with common patterns
        const searchPatterns = ['a', 'e', 'o'];
        
        for (const pattern of searchPatterns) {
            const matchingBrands = await apiHelper.getBrandsByPattern(pattern);
            
            expect(Array.isArray(matchingBrands), `Search results for "${pattern}" should be array`).toBe(true);
            
            // Verify all results actually match the pattern
            matchingBrands.forEach((brand: Brand) => {
                expect(brand.brand.toLowerCase(), `Brand "${brand.brand}" should contain "${pattern}"`).toContain(pattern);
            });
            
            console.log(`Pattern "${pattern}": found ${matchingBrands.length} matching brands`);
        }
    });

    test('Test brand lookup by ID', async () => {
        const allBrands = await apiHelper.getBrandsList();
        
        if (allBrands.brands.length > 0) {
            const testBrand = allBrands.brands[0];
            const foundBrand = await apiHelper.getBrandById(testBrand.id);
            
            expect(foundBrand, 'Should find existing brand by ID').not.toBeNull();
            expect(foundBrand?.id, 'Found brand ID should match').toBe(testBrand.id);
            expect(foundBrand?.brand, 'Found brand name should match').toBe(testBrand.brand);
            
            console.log(`Brand lookup successful: ${foundBrand?.brand}`);
        }
        
        // Test non-existent ID
        const nonExistentBrand = await apiHelper.getBrandById(99999);
        expect(nonExistentBrand, 'Non-existent brand should return null').toBeNull();
        
        console.log('Non-existent brand lookup handled correctly');
    });

    test('Performance and response time validation', async () => {
        const startTime = Date.now();
        const response = await apiHelper.getBrandsList();
        const endTime = Date.now();
        
        const responseTime = endTime - startTime;
        
        expect(response.responseCode, 'API should respond successfully').toBe(200);
        expect(responseTime, 'Response should be under 3 seconds').toBeLessThan(3000);
        
        console.log(`API Response Time: ${responseTime}ms`);
        console.log(`Brands received: ${response.brands.length}`);
    });

    test('Validate response structure with helper method', async () => {
        const response = await apiHelper.getBrandsList();
        const validation = apiHelper.validateBrandsListResponse(response);
        
        expect(validation.isValid, `Validation should pass. Errors: ${validation.errors.join(', ')}`).toBe(true);
        expect(validation.errors, 'Should have no validation errors').toHaveLength(0);
        
        console.log('Response structure validation passed');
        
        if (validation.errors.length > 0) {
            console.error('Validation errors found:', validation.errors);
        }
    });
});