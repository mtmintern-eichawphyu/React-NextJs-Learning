import { NextResponse } from "next/server";
import { getProducts, createProduct,deleteProduct } from "@/services/product.service";

export async function GET(){
    try{
        const products = await getProducts();
        return NextResponse.json(products,{status:200});
    }catch(error){
        return NextResponse.json(
        {message:"Failed to fetch products",error:error.message},
        {status:500}
    );
    }
}

export async function POST(request){
    try{
       const { name, price, stock } = await request.json();
        if (!name || !price) {
        return NextResponse.json({ message: "Product name and price are required." }, { status: 400 });
    }

        const newProduct = await createProduct(name,price,stock);

        return NextResponse.json(
            {message:"Product created successfully!",product:newProduct},
            {status:201}
        );
    }catch(error){
        return NextResponse.json(
            {message:"Failed to create product",error:error.message},
            {status:400}
        );
    }
}

export async function DELETE(request){
    try{
        const {searchParams} = new URL(request.url);
        const id= searchParams.get("id");

        if(!id){
            return NextResponse.json(
                {success:false,message:"Product ID is missing!"},
                {status:400}
            );
        }

        const success = await deleteProduct(id);

        if(!success){
            return NextResponse.json(
                {success:false,message:"Couldn't find the product or already deleted!"},
                {status:404}
            );
        }

        return NextResponse.json(
            {success:true,
                message:"Successfully deleted!"
            }
        )
    }catch(error){
        console.error("Delete API Error:", error);
    return NextResponse.json(
      { success: false, message: "Something in server is wrong!" },
      { status: 500 }
    );
    }
}
