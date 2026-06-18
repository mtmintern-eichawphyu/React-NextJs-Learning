import { 
    getProductsRepo, 
    createProductRepo, 
    deleteProductRepo, 
    getProductByIdRepo, 
    updateProductRepo, 
    createUsageRecord,
    getStockData,
    getAllUsageLogs,
    deleteUsageLog,
    getProductsWithCurrentStock
} from "@/repositories/product.repo";

export async function getProducts() {
    try {
        return await getProductsRepo();
    } catch (error) {
        console.error("Service Layer Error:", error);
        throw error;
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

export async function createProduct(name, price, stock) {
    if (!name || name.trim() === "") throw new Error("Fill product name!");
    if (typeof price !== "number" || price <= 0) throw new Error("Price must be number that is larger than 0!");
    if (typeof stock !== "number" || stock < 0) throw new Error("Stock must be number that should not be negative!");

    return await createProductRepo(name, price, stock);
}

export async function deleteProduct(id) {
    return await deleteProductRepo(id);
}

export async function recordUsage(productId, quantity) {
    const stockData = await getStockData(productId);
    const totalPurchased = stockData.totalPurchased || 0;
    const totalUsed = stockData.totalUsed || 0;
    const currentStock = totalPurchased - totalUsed;

    if (currentStock < quantity) {
        throw new Error("Insufficient stock to use");
    }
    const remainingStock = currentStock - quantity;
    return await createUsageRecord(productId, quantity,remainingStock);
}

export async function getUsageLogs() {
    return await getAllUsageLogs();
}

export async function removeUsage(id, productId, quantity) {
    return await deleteUsageLog(id, productId, quantity);
}

export async function getProductsForUsage() {
    return await getProductsWithCurrentStock();
}