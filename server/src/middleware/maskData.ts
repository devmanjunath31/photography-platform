// middleware/maskData.ts

import { Request, Response, NextFunction } from 'express';

// Define fields to mask
const sensitiveFields = ['Name']; // Add more fields as needed

// Middleware function to mask sensitive data
export function maskData(req: Request, res: Response, next: NextFunction) {
    if (res.locals.data) {
        console.log("data", res.locals.data);
        
        // Clone the data object to avoid mutating original data
        const maskedData = { ...res.locals.data };
        // Mask sensitive fields
        sensitiveFields.forEach((field) => {
            if (maskedData[field]) {
                maskedData[field] = '***MASKED***';
            }
        });
        // Update the response data with masked data
        res.locals.data = maskedData;
    }
    next();
}
