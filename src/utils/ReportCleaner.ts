import fs from 'fs';
import path from 'path';
import { Logger } from './Logger';

export class ReportCleaner {
    private logger: Logger;
    private projectRoot: string;

    constructor() {
        this.logger = new Logger();
        this.projectRoot = path.resolve(__dirname, '../..');
    }

    /**
     * Clean all test reports and artifacts
     */
    async cleanAllReports(): Promise<void> {
        this.logger.info('Starting report cleanup process...');

        try {
            await Promise.all([
                this.cleanHtmlReports(),
                this.cleanAllureReports(),
                this.cleanTestResults(),
                this.cleanPlaywrightArtifacts(),
                this.cleanLogs()
            ]);

            this.logger.info('Report cleanup completed successfully');
        } catch (error) {
            this.logger.error('Error during report cleanup', error as Error);
            throw error;
        }
    }

    /**
     * Clean HTML reports
     */
    async cleanHtmlReports(): Promise<void> {
        const htmlReportPath = path.join(this.projectRoot, 'playwright-report');
        await this.removeDirectory(htmlReportPath, 'HTML reports');
    }

    /**
     * Clean Allure reports and results
     */
    async cleanAllureReports(): Promise<void> {
        const allureResultsPath = path.join(this.projectRoot, 'allure-results');
        const allureReportPath = path.join(this.projectRoot, 'allure-report');

        await Promise.all([
            this.removeDirectory(allureResultsPath, 'Allure results'),
            this.removeDirectory(allureReportPath, 'Allure reports')
        ]);
    }

    /**
     * Clean test results directory
     */
    async cleanTestResults(): Promise<void> {
        const testResultsPath = path.join(this.projectRoot, 'test-results');
        await this.removeDirectory(testResultsPath, 'Test results');
    }

    /**
     * Clean Playwright artifacts
     */
    async cleanPlaywrightArtifacts(): Promise<void> {
        const artifactsPath = path.join(this.projectRoot, '.playwright');
        await this.removeDirectory(artifactsPath, 'Playwright artifacts');
    }

    /**
     * Clean log files (optional - keeps recent logs)
     */
    async cleanLogs(keepRecentDays: number = 7): Promise<void> {
        const logsPath = path.join(this.projectRoot, 'logs');
        
        if (!fs.existsSync(logsPath)) {
            return;
        }

        try {
            const files = fs.readdirSync(logsPath);
            const cutoffDate = new Date();
            cutoffDate.setDate(cutoffDate.getDate() - keepRecentDays);

            for (const file of files) {
                const filePath = path.join(logsPath, file);
                const stats = fs.statSync(filePath);
                
                if (stats.mtime < cutoffDate) {
                    fs.unlinkSync(filePath);
                    this.logger.info(`Removed old log file: ${file}`);
                }
            }
        } catch (error) {
            this.logger.warn(`Could not clean logs directory: ${error}`);
        }
    }

    /**
     * Clean specific report type
     */
    async cleanSpecificReport(reportType: 'html' | 'allure' | 'test-results' | 'artifacts'): Promise<void> {
        this.logger.info(`Cleaning ${reportType} reports...`);

        switch (reportType) {
            case 'html':
                await this.cleanHtmlReports();
                break;
            case 'allure':
                await this.cleanAllureReports();
                break;
            case 'test-results':
                await this.cleanTestResults();
                break;
            case 'artifacts':
                await this.cleanPlaywrightArtifacts();
                break;
            default:
                throw new Error(`Unknown report type: ${reportType}`);
        }
    }

    /**
     * Get cleanup summary
     */
    async getCleanupSummary(): Promise<{
        htmlReports: boolean;
        allureResults: boolean;
        allureReports: boolean;
        testResults: boolean;
        artifacts: boolean;
        totalSizeCleaned: string;
    }> {
        const summary = {
            htmlReports: !fs.existsSync(path.join(this.projectRoot, 'playwright-report')),
            allureResults: !fs.existsSync(path.join(this.projectRoot, 'allure-results')),
            allureReports: !fs.existsSync(path.join(this.projectRoot, 'allure-report')),
            testResults: !fs.existsSync(path.join(this.projectRoot, 'test-results')),
            artifacts: !fs.existsSync(path.join(this.projectRoot, '.playwright')),
            totalSizeCleaned: 'N/A'
        };

        return summary;
    }

    /**
     * Create backup of reports before cleaning
     */
    async createBackup(backupDir?: string): Promise<string> {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const backupPath = backupDir || path.join(this.projectRoot, 'backups', `reports-backup-${timestamp}`);

        this.logger.info(`Creating backup at: ${backupPath}`);

        // Ensure backup directory exists
        fs.mkdirSync(backupPath, { recursive: true });

        // Copy report directories to backup
        const reportDirs = [
            'playwright-report',
            'allure-results',
            'allure-report',
            'test-results'
        ];

        for (const dir of reportDirs) {
            const sourcePath = path.join(this.projectRoot, dir);
            const targetPath = path.join(backupPath, dir);

            if (fs.existsSync(sourcePath)) {
                await this.copyDirectory(sourcePath, targetPath);
                this.logger.info(`Backed up ${dir}`);
            }
        }

        this.logger.info(`Backup created successfully at: ${backupPath}`);
        return backupPath;
    }

    /**
     * Remove directory if it exists
     */
    private async removeDirectory(dirPath: string, description: string): Promise<void> {
        if (fs.existsSync(dirPath)) {
            try {
                fs.rmSync(dirPath, { recursive: true, force: true });
                this.logger.info(`Cleaned ${description}: ${dirPath}`);
            } catch (error) {
                this.logger.warn(`Could not remove ${description} directory: ${error}`);
            }
        } else {
            this.logger.info(`${description} directory not found, skipping: ${dirPath}`);
        }
    }

    /**
     * Copy directory recursively
     */
    private async copyDirectory(source: string, target: string): Promise<void> {
        fs.mkdirSync(target, { recursive: true });
        
        const items = fs.readdirSync(source);
        
        for (const item of items) {
            const sourcePath = path.join(source, item);
            const targetPath = path.join(target, item);
            
            if (fs.statSync(sourcePath).isDirectory()) {
                await this.copyDirectory(sourcePath, targetPath);
            } else {
                fs.copyFileSync(sourcePath, targetPath);
            }
        }
    }

    /**
     * Get directory size in MB
     */
    private getDirectorySize(dirPath: string): number {
        if (!fs.existsSync(dirPath)) {
            return 0;
        }

        let totalSize = 0;
        const items = fs.readdirSync(dirPath);

        for (const item of items) {
            const itemPath = path.join(dirPath, item);
            const stats = fs.statSync(itemPath);

            if (stats.isDirectory()) {
                totalSize += this.getDirectorySize(itemPath);
            } else {
                totalSize += stats.size;
            }
        }

        return totalSize;
    }

    /**
     * Format bytes to human readable format
     */
    private formatBytes(bytes: number): string {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
}

// Export singleton instance
export const reportCleaner = new ReportCleaner();