import {
    getProductsRepo,
    createProductRepo,
    deleteProductRepo,
    getProductByIdRepo,
    updateProductRepo, 
    createUsageRecord
} from "@/repositories/product.repo";

export async function getProducts(){
    try {
    return await getProductsRepo();
  } catch (error) {
    console.error("Service Layer Error:", error); 
  }
}

export async function getProductById(id) {
    if (!id) throw new Error("Product ID is required!");
    return await getProductByIdRepo(id);
}

export async function updateProduct(id, name, price, stock) {
    if (!id) throw new Error("Product ID is required!");
    
    if (!name || name.trim() === "") throw new Error("Fill product name!");
    if (typeof price !== "number" || price <= 0) throw new Error("Price must be > 0!");
    if (typeof stock !== "number" || stock < 0) throw new Error("Stock cannot be negative!");

    return await updateProductRepo(id, name, price, stock);
}

export async function createProduct(name,price,stock){
    if(!name || name.trim() === ""){
        throw new Error ("Fill product name!");
    }

    if(typeof price !== "number" || price<=0){
        throw new Error("Price must be number that is larger than 0!")
    }

    if(typeof stock !=="number" || stock<0){
        throw new Error("Stock must be number that should not be negative!")
    }

    return await createProductRepo(name,price,stock);
}

export async function deleteProduct(id){
    const isDeleted = await deleteProductRepo(id);
    return isDeleted;
}

export async function recordUsage(productId, quantity) {
    const [purchaseRes] = await db.query("SELECT SUM(quantity) as totalPurchased FROM purchases WHERE product_id = ?", [productId]);
    const [usageRes] = await db.query("SELECT SUM(quantity_used) as totalUsed FROM product_usage WHERE product_id = ?", [productId]);

    const totalPurchased = purchaseRes[0].totalPurchased || 0;
    const totalUsed = usageRes[0].totalUsed || 0;
    
    const currentStock = totalPurchased - totalUsed;

    if (currentStock < quantity) {
        throw new Error("Insufficient stock to use");
    }

    await createUsageRecord(productId, quantity, currentStock - quantity);
}