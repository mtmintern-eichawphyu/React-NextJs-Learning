import {z} from "zod";

export const loginSchema = z.object({
    username:z.string().min(4,"Username must be at least 4 characters!"),
    password:z.string().min(7,"Password must be at least 7 characters!"),
})