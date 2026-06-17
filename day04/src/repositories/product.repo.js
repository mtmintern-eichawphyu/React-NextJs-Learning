import db from "@/lib/db";


// insert product
export async function createProductRepo(name,price,stock){
        const [result] = await db.query("INSERT INTO products(name,price,stock) VALUES(?,?,?)",[name,price,stock]);
        return {id:result.insertId,name,price,stock};
}

// get all products
export async function getProductsRepo(){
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
export async function deleteProductRepo(id){
        const [result] = await db.query("DELETE FROM products WHERE id =?",[id]);
        return result.affectedRows>0;
}

export async function createUsageRecord(productId, quantity, remainingStock) {
    return await db.query(
        "INSERT INTO product_usage (product_id, quantity_used, stock_after_usage) VALUES (?, ?, ?)",
        [productId, quantity, remainingStock]
    );
}