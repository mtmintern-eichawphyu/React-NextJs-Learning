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

// delete
export async function deleteProductRepo(id){
        const [result] = await db.query("DELETE FROM products WHERE id =?",[id]);
        return result.affectedRows>0;
}