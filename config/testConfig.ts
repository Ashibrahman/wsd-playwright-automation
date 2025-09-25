import dotenv from 'dotenv';
import path from 'path';

// Load environment-specific configuration
dotenv.config({
    path: path.resolve(__dirname, `.env.${process.env.ENV || 'dev'}`),
});

export const Config = {
    baseUrl: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',
    
    // Add timeout configurations
    timeout: {
        default: parseInt(process.env.DEFAULT_TIMEOUT || '30000'),
        short: 5000,
        long: 60000
    },

    // URLs for different pages/features
    urls: {
        login: '/web/index.php/auth/login',
        dashboard: '/web/index.php/dashboard/index',
        admin: '/web/index.php/admin/viewSystemUsers',
        myInfo: '/web/index.php/pim/viewMyDetails',
        timeModule: '/web/index.php/time/viewTimeModule',
        punchInOut: '/web/index.php/attendance/punchIn',
        attendanceRecords: '/web/index.php/attendance/viewAttendanceRecord',
        logout: '/web/index.php/auth/logout',
        // Add more URLs as needed
    },

    // Test user credentials  
    users: {
        admin: {
            username: 'ashibrahman37@gmail.com',
            password: 'Prince#123'
        },
        // Add more user types as needed
    }
};
