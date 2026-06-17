import {z} from "zod";

export const productSchema = z.object({
    name :z.string().min(3,"Product name must be at least 3 characters!"),
    price:z.coerce.number().positive("Price must be positive number!"),
    stock:z.coerce.number().int().nonnegative("Stock cannot be negative!"),
})