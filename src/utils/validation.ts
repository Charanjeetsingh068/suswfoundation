import { z } from 'zod';

export const mobile = z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number');
export const required = (message: string) => z.string().trim().min(2, message);
