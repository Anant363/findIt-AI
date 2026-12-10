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