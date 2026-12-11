import { z } from "zod";

export const createItemSchema = z.strictObject({
    name: z.string().trim().min(2).max(100),

    description: z.string().trim().min(10).max(2000),

    category: z.enum([
        "electronics",
        "bags",
        "clothing",
        "accessories",
        "documents",
        "jewellery",
        "keys",
        "other"
    ]),

    type: z.enum(["lost", "found"]),

    color: z.string().trim().max(50).optional(),

    location: z.string().trim().min(2).max(200),

    date: z.iso.date().transform(
        (value) => new Date(`${value}T00:00:00.000Z`)
    )
});

export const updateItemSchema = z.strictObject({
    name: z.string().trim().min(2).max(100).optional(),

    description: z.string().trim().min(10).max(2000).optional(),

    category: z.enum([
        "electronics",
        "bags",
        "clothing",
        "accessories",
        "documents",
        "jewellery",
        "keys",
        "other"
    ]).optional(),

    type: z.enum(["lost", "found"]).optional(),

    color: z.string().trim().max(50).optional(),

    location: z.string().trim().min(2).max(200).optional(),

    date: z.iso.date().transform(
        (value) => new Date(`${value}T00:00:00.000Z`)
    ).optional()
}).refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided for update"
);