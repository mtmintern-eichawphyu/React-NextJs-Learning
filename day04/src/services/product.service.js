import {
    getProductsRepo,
    createProductRepo,
    deleteProductRepo
} from "@/repositories/product.repo";

export async function getProducts(){
    return await getProductsRepo();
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