import { APIRequestContext, APIResponse } from '@playwright/test';
import { Logger } from './Logger';

export interface Brand {
    id: number;
    brand: string;
}

export interface BrandsListResponse {
    responseCode: number;
    brands: Brand[];
}

export interface APIErrorResponse {
    responseCode: number;
    message: string;
}

export class APIHelper {
    private request: APIRequestContext;
    private baseURL: string;
    private logger: Logger;

    // Automation API constants
    static readonly AUTOMATION_BASE_URL = 'https://automationexercise.com';
    static readonly ENDPOINTS = {
        BRANDS_LIST: '/api/brandsList',
        PRODUCTS_LIST: '/api/productsList',
        SEARCH_PRODUCT: '/api/searchProduct',
        CREATE_ACCOUNT: '/api/createAccount',
        DELETE_ACCOUNT: '/api/deleteAccount',
        VERIFY_LOGIN: '/api/verifyLogin',
        GET_USER_BY_EMAIL: '/api/getUserDetailByEmail'
    } as const;

    constructor(request: APIRequestContext, baseURL?: string) {
        this.request = request;
        this.baseURL = baseURL || APIHelper.AUTOMATION_BASE_URL;
        this.logger = new Logger();
    }

    /**
     * Send GET request
     */
    async get(endpoint: string, headers?: Record<string, string>) {
        this.logger.info(`Making GET request to: ${endpoint}`);
        const response = await this.request.get(`${this.baseURL}${endpoint}`, {
            headers,
        });
        return response;
    }

    /**
     * Send POST request
     */
    async post(endpoint: string, data: Record<string, unknown>, headers?: Record<string, string>) {
        this.logger.info(`Making POST request to: ${endpoint}`);
        const response = await this.request.post(`${this.baseURL}${endpoint}`, {
            headers,
            data,
        });
        return response;
    }

    /**
     * Send PUT request
     */
    async put(endpoint: string, data: Record<string, unknown>, headers?: Record<string, string>) {
        this.logger.info(`Making PUT request to: ${endpoint}`);
        const response = await this.request.put(`${this.baseURL}${endpoint}`, {
            headers,
            data,
        });
        return response;
    }

    /**
     * Send DELETE request
     */
    async delete(endpoint: string, headers?: Record<string, string>) {
        this.logger.info(`Making DELETE request to: ${endpoint}`);
        const response = await this.request.delete(`${this.baseURL}${endpoint}`, {
            headers,
        });
        return response;
    }

    /**
     * Handle API response
     */
    async handleResponse(response: APIResponse) {
        const status = response.status();
        const responseText = await response.text();
        
        this.logger.info(`API Response Status: ${status}`);
        this.logger.info(`API Response Body: ${responseText}`);
        
        if (!response.ok()) {
            this.logger.error(`API request failed with status ${status}`);
            throw new Error(`API request failed with status ${status}: ${responseText}`);
        }
        
        try {
            return JSON.parse(responseText);
        } catch (error) {
            this.logger.error('Failed to parse JSON response', error as Error);
            return responseText;
        }
    }

    /**
     * Get response as JSON with error handling
     */
    async getResponseJson<T = any>(response: APIResponse): Promise<T> {
        const data = await this.handleResponse(response);
        return data as T;
    }

    /**
     * Validate response status code
     */
    validateStatusCode(response: APIResponse, expectedStatus: number = 200): boolean {
        const actualStatus = response.status();
        const isValid = actualStatus === expectedStatus;
        
        if (!isValid) {
            this.logger.error(`Status validation failed. Expected: ${expectedStatus}, Actual: ${actualStatus}`);
        }
        
        return isValid;
    }

    // ===== AUTOMATION API METHODS =====

    /**
     * Get brands list from Automation API
     */
    async getBrandsList(): Promise<BrandsListResponse> {
        this.logger.info('Fetching brands list from Automation Exercise API');
        
        try {
            const response = await this.get(APIHelper.ENDPOINTS.BRANDS_LIST);
            return await this.getResponseJson<BrandsListResponse>(response);
        } catch (error) {
            this.logger.error('Failed to fetch brands list', error as Error);
            throw error;
        }
    }

    /**
     * Get products list from Automation API
     */
    async getProductsList(): Promise<any> {
        this.logger.info('Fetching products list from Automation Exercise API');
        
        try {
            const response = await this.get(APIHelper.ENDPOINTS.PRODUCTS_LIST);
            return await this.getResponseJson(response);
        } catch (error) {
            this.logger.error('Failed to fetch products list', error as Error);
            throw error;
        }
    }

    /**
     * Search for products
     */
    async searchProduct(searchTerm: string): Promise<any> {
        this.logger.info(`Searching for products with term: ${searchTerm}`);
        
        try {
            const response = await this.post(APIHelper.ENDPOINTS.SEARCH_PRODUCT, {
                search_product: searchTerm
            });
            return await this.getResponseJson(response);
        } catch (error) {
            this.logger.error('Failed to search products', error as Error);
            throw error;
        }
    }

    /**
     * Verify login credentials
     */
    async verifyLogin(email: string, password: string): Promise<any> {
        this.logger.info(`Verifying login for email: ${email}`);
        
        try {
            const response = await this.post(APIHelper.ENDPOINTS.VERIFY_LOGIN, {
                email,
                password
            });
            return await this.getResponseJson(response);
        } catch (error) {
            this.logger.error('Failed to verify login', error as Error);
            throw error;
        }
    }

    /**
     * Get user details by email
     */
    async getUserByEmail(email: string): Promise<any> {
        this.logger.info(`Getting user details for email: ${email}`);
        
        try {
            const response = await this.get(`${APIHelper.ENDPOINTS.GET_USER_BY_EMAIL}?email=${encodeURIComponent(email)}`);
            return await this.getResponseJson(response);
        } catch (error) {
            this.logger.error('Failed to get user details', error as Error);
            throw error;
        }
    }

    /**
     * Validate brands list response structure
     */
    validateBrandsListResponse(response: BrandsListResponse): {
        isValid: boolean;
        errors: string[];
    } {
        const errors: string[] = [];
        
        // Check response code
        if (typeof response.responseCode !== 'number') {
            errors.push('responseCode should be a number');
        } else if (response.responseCode !== 200) {
            errors.push(`Expected responseCode 200, got ${response.responseCode}`);
        }
        
        // Check brands array
        if (!Array.isArray(response.brands)) {
            errors.push('brands should be an array');
        } else {
            // Validate each brand object
            response.brands.forEach((brand, index) => {
                if (typeof brand.id !== 'number') {
                    errors.push(`Brand[${index}].id should be a number`);
                }
                if (typeof brand.brand !== 'string') {
                    errors.push(`Brand[${index}].brand should be a string`);
                }
            });
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Get brands by name pattern
     */
    async getBrandsByPattern(pattern: string): Promise<Brand[]> {
        const brandsResponse = await this.getBrandsList();
        const regex = new RegExp(pattern, 'i'); // Case-insensitive search
        
        return brandsResponse.brands.filter(brand => 
            regex.test(brand.brand)
        );
    }

    /**
     * Get brand by ID
     */
    async getBrandById(id: number): Promise<Brand | null> {
        const brandsResponse = await this.getBrandsList();
        return brandsResponse.brands.find(brand => brand.id === id) || null;
    }
}
