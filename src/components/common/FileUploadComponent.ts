import { FormComponent } from './FormComponent';
import { Page } from '@playwright/test';

export class FileUploadComponent extends FormComponent {
    private readonly fileInput = 'input[type="file"]';
    private readonly uploadButton = '[data-testid="upload-button"]';
    private readonly progressBar = '[data-testid="upload-progress"]';
    private readonly uploadStatus = '[data-testid="upload-status"]';
    private readonly fileList = '[data-testid="file-list"]';

    constructor(page: Page, rootLocator: string) {
        super(page, rootLocator);
    }

    /**
     * Upload single file
     */
    async uploadFile(filePath: string) {
        await this.page.locator(this.fileInput).setInputFiles(filePath);
        await this.click(this.uploadButton);
        await this.waitForUploadComplete();
    }

    /**
     * Upload multiple files
     */
    async uploadFiles(filePaths: string[]) {
        await this.page.locator(this.fileInput).setInputFiles(filePaths);
        await this.click(this.uploadButton);
        await this.waitForUploadComplete();
    }

    /**
     * Wait for upload to complete
     */
    async waitForUploadComplete(timeout = 30000) {
        await this.page.locator(this.progressBar).waitFor({ state: 'hidden', timeout });
        const status = await this.getUploadStatus();
        if (status !== 'success') {
            throw new Error(`Upload failed with status: ${status}`);
        }
    }

    /**
     * Get upload status
     */
    async getUploadStatus(): Promise<string> {
        return (await this.getTextContent(this.uploadStatus)) || '';
    }

    /**
     * Get list of uploaded files
     */
    async getUploadedFiles(): Promise<string[]> {
        const files = await this.page.locator(`${this.fileList} li`).all();
        return Promise.all(files.map(async file => (await file.textContent()) || ''));
    }

    /**
     * Remove uploaded file
     */
    async removeFile(fileName: string) {
        await this.page.locator(`${this.fileList} li:has-text("${fileName}") button[aria-label="Remove"]`).click();
    }

    /**
     * Clear all uploaded files
     */
    async clearFiles() {
        const files = await this.getUploadedFiles();
        for (const file of files) {
            await this.removeFile(file);
        }
    }

    /**
     * Get upload progress
     */
    async getUploadProgress(): Promise<number> {
        const progress = await this.page.locator(this.progressBar);
        return Number(await progress.getAttribute('value')) || 0;
    }

    /**
     * Check if file type is allowed
     */
    async isFileTypeAllowed(fileName: string): Promise<boolean> {
        const input = this.page.locator(this.fileInput);
        const accept = await input.getAttribute('accept') || '';
        const fileExtension = fileName.split('.').pop()?.toLowerCase();
        const allowedTypes = accept.split(',').map(type => type.trim().toLowerCase());
        
        return allowedTypes.some(type => {
            if (type.startsWith('.')) {
                return type.substring(1) === fileExtension;
            }
            if (type.includes('/*')) {
                const mimePrefix = type.split('/')[0];
                return fileName.toLowerCase().endsWith(mimePrefix);
            }
            return false;
        });
    }
}
