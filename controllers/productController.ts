import { createProduct, deleteProductById, getProductByID, getProducts } from "../services/products.js"
import type { Product } from "../types/Product.js";

export const handleGetProducts = async () => {
    const products: Product[] = await getProducts();
    products.forEach(product => {
        console.log(`PRODUCTO N° ${product.id}`);
        console.log(product.title);
        console.log(`Precio: $${product.price}`);
        console.log(`Categoria: ${product.category}`);
    });
}

export const handleGetProductByID = async (id: number) => {
    const product: Product = await getProductByID(id);
    console.log(`PRODUCTO N° ${product.id}`);
    console.log(product.title);
    console.log(`Precio: $${product.price}`);
    console.log(`Categoria: ${product.category}`);
}

export const handleCreateProduct = async (title: string, price: number, category: string) => {
    const product: Product = await createProduct({title, price, category});
    console.log("PRODUCTO CREADO.")
    console.log(`Producto n° ${product.id}`);
    console.log(product.title);
    console.log(`Precio: $${product.price}`);
    console.log(`Categoria: ${product.category}`);
}

export const handleDeleteProductByID = async (id: number) => {
    const product: Product = await deleteProductById(id);
    console.log("PRODUCTO ELIMINADO.")
    console.log(`Producto n° ${product.id}`);
    console.log(product.title);
    console.log(`Precio: $${product.price}`);
    console.log(`Categoria: ${product.category}`);
}



