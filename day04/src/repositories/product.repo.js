import db from "@/lib/db";

// insert product
export async function createProductRepo(name, price, stock) {
    const [result] = await db.query(
        "INSERT INTO products(name, price, stock) VALUES(?,?,?)", 
        [name, price, stock]
    );
    return { id: result.insertId, name, price, stock };
}

// get all products
export async function getProductsRepo() {
    const [rows] = await db.query("SELECT * FROM products");
    return rows;
}

export async function getProductByIdRepo(id) {
    const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [id]);
    return rows[0];
}

// Edit 
export async function updateProductRepo(id, name, price, stock) {
    const [result] = await db.query(
        "UPDATE products SET name = ?, price = ?, stock = ? WHERE id = ?",
        [name, price, stock, id]
    );
    return result.affectedRows > 0;
}

// delete
export async function deleteProductRepo(id) {
    const [result] = await db.query("DELETE FROM products WHERE id = ?", [id]);
    return result.affectedRows > 0;
}

// Stock calculations logic 
export async function getStockData(productId) {
    const [purchaseRes] = await db.query(
        "SELECT stock as totalPurchased FROM products WHERE id = ?", 
        [productId]
    );
    const [usageRes] = await db.query(
        "SELECT SUM(quantity_used) as totalUsed FROM product_usage WHERE product_id = ?", 
        [productId]
    );
    
    return {
        totalPurchased: purchaseRes[0]?.totalPurchased || 0,
        totalUsed: usageRes[0]?.totalUsed || 0
    };
}

export async function createUsageRecord(productId, quantity, remainingStock) {
    return await db.query(
        "INSERT INTO product_usage (product_id, quantity_used, stock_after_usage) VALUES (?, ?, ?)",
        [productId, quantity, remainingStock]
    );
}

export async function getAllUsageLogs() 
{
    const query = `
        SELECT u.*, p.name as product_name 
        FROM product_usage u
        JOIN products p ON u.product_id = p.id
        ORDER BY u.created_at DESC
    `;
    const [rows] = await db.query(query);
    return rows;
}

export async function deleteUsageLog(id, productId, quantityUsed) {
    await db.query("DELETE FROM product_usage WHERE id = ?", [id]);
}

export async function getProductsWithCurrentStock() {
 const query = `
        SELECT p.*, 
               (SELECT pu.stock_after_usage 
                FROM product_usage pu 
                WHERE pu.product_id = p.id 
                ORDER BY pu.created_at DESC 
                LIMIT 1) as last_stock_after_usage
        FROM products p
    `;
    const [rows] = await db.query(query); 
    return rows;
}