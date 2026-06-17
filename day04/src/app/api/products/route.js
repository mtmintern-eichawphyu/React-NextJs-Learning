import { getProducts, createProduct, recordUsage } from "@/services/product.service";
import { NextResponse } from "next/server";
import { productSchema } from "@/lib/validations/product";

export async function GET() {
  try {
    const products = await getProducts();
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { action, ...data } = body; 

    if (action === "CREATE") {
      const { name, price, stock } = productSchema.parse(data);
      const newProduct = await createProduct(name, price, stock);
      return NextResponse.json(newProduct, { status: 201 });
    }

    if (action === "RECORD_USAGE") {
      const { productId, quantity } = data;
      const result = await recordUsage(productId, quantity);
      return NextResponse.json({ message: "Usage recorded", result });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}