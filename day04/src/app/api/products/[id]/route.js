import { getProductById, updateProduct, deleteProduct } from "@/services/product.service";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const { id } = await params;
  const product = await getProductById(id);
  return NextResponse.json(product || { message: "Not found" }, { status: product ? 200 : 404 });
}

export async function PUT(request, { params }) {
  const { id } = await params;
  const { name, price, stock } = await request.json();
  const success = await updateProduct(id, name, price, stock);
  return NextResponse.json({ success });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const success = await deleteProduct(id);
  return NextResponse.json({ success });
}