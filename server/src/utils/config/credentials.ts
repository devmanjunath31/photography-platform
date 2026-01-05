// src/config/credentials.ts
require('dotenv').config();

export default {
    EMAIL: process.env.SMTP_EMAIL || '',
    YOURNAME: 'Kiran ARK',
    SMTP_EMAIL: process.env.SMTP_EMAIL || '',
    SMTP_PASSWORD: process.env.SMTP_PASSWORD || '',
    SMTP_HOST: process.env.SMTP_HOST || '',
    SMTP_PORT: parseInt(process.env.SMTP_PORT || '465'),
    SMTP_SECURE: process.env.SMTP_SECURE === 'true'
};