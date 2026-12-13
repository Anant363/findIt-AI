import { z } from "zod";

export const rejectItemSchema = z.strictObject({
    reason: z.string()
        .trim()
        .min(10, "Rejection reason must contain at least 10 characters")
        .max(500, "Rejection reason cannot exceed 500 characters")
});

export const pendingItemsQuerySchema = z.strictObject({
    page: z.coerce.number()
        .int()
        .positive()
        .default(1),

    limit: z.coerce.number()
        .int()
        .min(1)
        .max(50)
        .default(10)
});