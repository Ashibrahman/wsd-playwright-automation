# Report Cleaner Documentation

The Report Cleaner is a comprehensive utility for managing Playwright test reports and artifacts. It automatically cleans previous reports before running new tests, ensuring you always have fresh, clean reports.

## Features

- 🧹 **Automatic Cleanup**: Automatically cleans reports before test runs
- 📦 **Backup Support**: Create backups before cleaning
- 🎯 **Selective Cleaning**: Clean specific report types
- 📊 **Status Monitoring**: Check current report status
- 🚀 **CLI Integration**: Easy-to-use command line interface
- ⚡ **Global Setup**: Automatic integration with Playwright tests

## Report Types Cleaned

- **HTML Reports** (`playwright-report/`)
- **Allure Results** (`allure-results/`)
- **Allure Reports** (`allure-report/`)
- **Test Results** (`test-results/`)
- **Playwright Artifacts** (`.playwright/`)
- **Log Files** (older than 7 days by default)

## Usage

### 1. Automatic Cleanup (Recommended)

The report cleaner is automatically integrated with your Playwright tests. When you run tests, previous reports are cleaned automatically:

```bash
npm run test          # Automatically cleans reports before running
npm run test:headed   # Automatically cleans reports before running
```

### 2. Manual Cleanup

#### Clean All Reports
```bash
npm run clean:reports                    # Clean all reports
npm run clean:reports:backup            # Clean all reports with backup
```

#### Clean Specific Report Types
```bash
npm run clean:html        # Clean only HTML reports
npm run clean:allure      # Clean only Allure reports  
npm run clean:artifacts   # Clean only Playwright artifacts
```

#### Status and Backup
```bash
npm run reports:status    # Check current report status
npm run reports:backup    # Create backup of current reports
```

### 3. CLI Usage

You can also use the CLI directly:

```bash
# Clean all reports
npx tsx scripts/clean-reports.ts all

# Clean with backup
npx tsx scripts/clean-reports.ts all --backup

# Clean specific type
npx tsx scripts/clean-reports.ts specific html

# Check status
npx tsx scripts/clean-reports.ts status

# Create backup
npx tsx scripts/clean-reports.ts backup
```

### 4. Test with Explicit Cleanup

If you want to explicitly clean before running tests:

```bash
npm run test:clean         # Clean reports then run tests
npm run test:clean:headed  # Clean reports then run tests in headed mode
```

## CLI Commands

### `clean-reports all [options]`
Clean all test reports and artifacts.

**Options:**
- `-b, --backup` - Create backup before cleaning
- `--backup-dir <dir>` - Custom backup directory

**Examples:**
```bash
npx tsx scripts/clean-reports.ts all
npx tsx scripts/clean-reports.ts all --backup
npx tsx scripts/clean-reports.ts all --backup --backup-dir ./my-backups
```

### `clean-reports specific <type>`
Clean specific report type.

**Types:**
- `html` - HTML reports
- `allure` - Allure reports and results
- `test-results` - Test result artifacts
- `artifacts` - Playwright artifacts

**Examples:**
```bash
npx tsx scripts/clean-reports.ts specific html
npx tsx scripts/clean-reports.ts specific allure
```

### `clean-reports status`
Show current report status.

```bash
npx tsx scripts/clean-reports.ts status
```

### `clean-reports backup [options]`
Create backup of current reports.

**Options:**
- `--dir <directory>` - Custom backup directory

**Examples:**
```bash
npx tsx scripts/clean-reports.ts backup
npx tsx scripts/clean-reports.ts backup --dir ./backups/manual-backup
```

## Configuration

### Global Setup Integration

The report cleaner is integrated via Playwright's global setup in `config/playwright.config.ts`:

```typescript
const config: PlaywrightTestConfig = {
  // ... other config
  globalSetup: require.resolve('./global-setup'),
  // ...
};
```

### Customizing Cleanup Behavior

You can customize the cleanup behavior by modifying `src/utils/ReportCleaner.ts`:

- **Log Retention**: Change `keepRecentDays` parameter in `cleanLogs()` method
- **Backup Location**: Modify default backup path in `createBackup()` method
- **Additional Directories**: Add more directories to clean in `cleanAllReports()` method

## Backup System

### Automatic Backups
```bash
npm run clean:reports:backup
```

### Manual Backups
```bash
npm run reports:backup
```

### Backup Structure
Backups are created in the `backups/` directory with timestamp:
```
backups/
└── reports-backup-2025-09-18T19-00-00-000Z/
    ├── playwright-report/
    ├── allure-results/
    ├── allure-report/
    └── test-results/
```

## Status Monitoring

Check what reports are currently present:

```bash
npm run reports:status
```

Output example:
```
📊 Report Status:
✅ HTML Reports: Clean
📁 Allure Results: Present
📁 Allure Reports: Present
✅ Test Results: Clean
✅ Playwright Artifacts: Clean
```

## Integration Examples

### Pre-Test Cleanup
```bash
# Always clean before running critical tests
npm run clean:reports && npm run test:orangehrm
```

### Backup Before Major Test Runs
```bash
# Backup current reports before major test suite
npm run reports:backup
npm run test:parallel
```

### Selective Cleanup for Development
```bash
# Clean only HTML reports during development
npm run clean:html
npm run test:headed
```

## Troubleshooting

### Permission Issues
If you encounter permission issues on Windows:
```bash
# Run PowerShell as Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### CLI Not Working
Ensure tsx is installed:
```bash
npm install tsx --save-dev
```

### Global Setup Not Running
Verify `global-setup.ts` is properly configured in `playwright.config.ts`:
```typescript
globalSetup: require.resolve('./global-setup'),
```

## Best Practices

1. **Always Use Automatic Cleanup**: Let the global setup handle cleanup automatically
2. **Create Backups for Important Runs**: Use `--backup` flag for critical test runs
3. **Monitor Report Status**: Use `reports:status` to check what needs cleaning
4. **Selective Cleaning in Development**: Use specific cleanup commands during development
5. **Regular Backup Cleanup**: Periodically clean old backups to save disk space

## File Structure

```
f:\playwright-automation\
├── src/utils/ReportCleaner.ts       # Main report cleaner utility
├── scripts/clean-reports.ts         # CLI interface
├── config/global-setup.ts          # Playwright global setup
├── config/playwright.config.ts     # Playwright configuration
└── backups/                        # Backup storage (auto-created)
```

## API Reference

### ReportCleaner Class

#### Methods

- `cleanAllReports(): Promise<void>` - Clean all report types
- `cleanSpecificReport(type): Promise<void>` - Clean specific report type
- `createBackup(dir?): Promise<string>` - Create backup of current reports
- `getCleanupSummary(): Promise<object>` - Get status of all report directories
- `cleanHtmlReports(): Promise<void>` - Clean HTML reports only
- `cleanAllureReports(): Promise<void>` - Clean Allure reports only
- `cleanTestResults(): Promise<void>` - Clean test results only
- `cleanPlaywrightArtifacts(): Promise<void>` - Clean Playwright artifacts only

This comprehensive report cleaner ensures your test reports are always fresh and organized!