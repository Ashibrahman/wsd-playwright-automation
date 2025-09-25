import { reportCleaner } from '../src/utils/ReportCleaner';

/**
 * Global setup that runs before all tests
 * This will clean previous reports automatically
 */
async function globalSetup() {
    console.log('Cleaning previous test reports...');
    
    try {
        // Clean all previous reports
        await reportCleaner.cleanAllReports();
        console.log('Previous reports cleaned successfully');
    } catch (error) {
        console.warn('Warning: Could not clean previous reports:', error);
        // Don't fail the test run if cleanup fails
    }
}

export default globalSetup;