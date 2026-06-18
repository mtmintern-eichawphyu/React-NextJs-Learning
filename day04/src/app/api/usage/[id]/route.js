import { removeUsage } from "@/services/product.service";

export async function DELETE(req, { params }) {
  const { id } = await params;
  const { productId, quantity } = await req.json(); // Body ထဲကနေ data ယူမယ်
  
  await removeUsage(id, productId, quantity);
  return Response.json({ success: true });
}