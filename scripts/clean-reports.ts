#!/usr/bin/env node

import { reportCleaner } from '../src/utils/ReportCleaner';
import { program } from 'commander';
import chalk from 'chalk';

interface CleanupOptions {
    backup?: boolean;
    backupDir?: string;
}

interface BackupOptions {
    dir?: string;
}

// CLI Program setup
program
    .name('clean-reports')
    .description('Clean Playwright test reports and artifacts')
    .version('1.0.0');

// Clean all reports
program
    .command('all')
    .description('Clean all test reports and artifacts')
    .option('-b, --backup', 'Create backup before cleaning')
    .option('--backup-dir <dir>', 'Custom backup directory')
    .action(async (options: CleanupOptions) => {
        try {
            console.log(chalk.blue('🧹 Starting comprehensive report cleanup...'));
            
            let backupPath: string | undefined;
            if (options.backup) {
                console.log(chalk.yellow('📦 Creating backup...'));
                backupPath = await reportCleaner.createBackup(options.backupDir);
                console.log(chalk.green(`✅ Backup created: ${backupPath}`));
            }

            await reportCleaner.cleanAllReports();
            
            const summary = await reportCleaner.getCleanupSummary();
            printSummary(summary);
            
            console.log(chalk.green('✅ All reports cleaned successfully!'));
            
            if (backupPath) {
                console.log(chalk.blue(`📦 Backup available at: ${backupPath}`));
            }
            
        } catch (error) {
            console.error(chalk.red('❌ Error cleaning reports:'), error);
            process.exit(1);
        }
    });

// Clean specific report type
program
    .command('specific <type>')
    .description('Clean specific report type (html|allure|test-results|artifacts)')
    .action(async (type: string) => {
        const validTypes = ['html', 'allure', 'test-results', 'artifacts'];
        
        if (!validTypes.includes(type)) {
            console.error(chalk.red(`❌ Invalid report type: ${type}`));
            console.log(chalk.yellow(`Valid types: ${validTypes.join(', ')}`));
            process.exit(1);
        }

        try {
            console.log(chalk.blue(`🧹 Cleaning ${type} reports...`));
            await reportCleaner.cleanSpecificReport(type as 'html' | 'allure' | 'test-results' | 'artifacts');
            console.log(chalk.green(`✅ ${type} reports cleaned successfully!`));
        } catch (error) {
            console.error(chalk.red('❌ Error cleaning reports:'), error);
            process.exit(1);
        }
    });

// Status command
program
    .command('status')
    .description('Show current report status')
    .action(async () => {
        try {
            console.log(chalk.blue('📊 Report Status:'));
            const summary = await reportCleaner.getCleanupSummary();
            printDetailedStatus(summary);
        } catch (error) {
            console.error(chalk.red('❌ Error getting status:'), error);
            process.exit(1);
        }
    });

// Backup command
program
    .command('backup')
    .description('Create backup of current reports')
    .option('--dir <directory>', 'Custom backup directory')
    .action(async (options: BackupOptions) => {
        try {
            console.log(chalk.blue('📦 Creating backup...'));
            const backupPath = await reportCleaner.createBackup(options.dir);
            console.log(chalk.green(`✅ Backup created: ${backupPath}`));
        } catch (error) {
            console.error(chalk.red('❌ Error creating backup:'), error);
            process.exit(1);
        }
    });

// Helper functions
function printSummary(summary: any) {
    console.log(chalk.blue('\n📋 Cleanup Summary:'));
    console.log(`${getStatusIcon(summary.htmlReports)} HTML Reports`);
    console.log(`${getStatusIcon(summary.allureResults)} Allure Results`);
    console.log(`${getStatusIcon(summary.allureReports)} Allure Reports`);
    console.log(`${getStatusIcon(summary.testResults)} Test Results`);
    console.log(`${getStatusIcon(summary.artifacts)} Playwright Artifacts`);
}

function printDetailedStatus(summary: any) {
    console.log(`${getStatusIcon(summary.htmlReports)} HTML Reports: ${summary.htmlReports ? 'Clean' : 'Present'}`);
    console.log(`${getStatusIcon(summary.allureResults)} Allure Results: ${summary.allureResults ? 'Clean' : 'Present'}`);
    console.log(`${getStatusIcon(summary.allureReports)} Allure Reports: ${summary.allureReports ? 'Clean' : 'Present'}`);
    console.log(`${getStatusIcon(summary.testResults)} Test Results: ${summary.testResults ? 'Clean' : 'Present'}`);
    console.log(`${getStatusIcon(summary.artifacts)} Playwright Artifacts: ${summary.artifacts ? 'Clean' : 'Present'}`);
}

function getStatusIcon(isClean: boolean): string {
    return isClean ? chalk.green('✅') : chalk.yellow('📁');
}

// Parse command line arguments
program.parse();

// Show help if no arguments provided
if (!process.argv.slice(2).length) {
    program.outputHelp();
}