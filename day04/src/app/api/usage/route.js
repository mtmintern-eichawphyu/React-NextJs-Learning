// src/app/api/products/usage/route.js
import { recordUsage } from "@/services/product.service";

export async function POST(req) {
  const { productId, quantity } = await req.json();
  try {
    await recordUsage(productId, parseInt(quantity));
    return Response.json({ success: true });
  } catch (error) {
    console.error("API Route Error:", error.message);
    return Response.json({ error: error.message }, { status: 400 });
  }
}