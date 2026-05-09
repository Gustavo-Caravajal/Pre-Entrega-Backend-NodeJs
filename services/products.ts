import type { createdProduct, Product } from "../types/Product.js";

const BASE_URL = "https://fakestoreapi.com/products";

export const getProducts = async (): Promise<Product[]> => {
    const res = await fetch(BASE_URL);
    if (!res.ok) {
        throw new Error("Error al obtener los productos.");
    }
    const results = await res.json();
    return results;
}

export const getProductByID = async (id: number): Promise<Product> => {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) {
        throw new Error("Error al obtener el producto.");
    }
    const results = await res.json();
    return results;
}

export const createProduct = async (product: createdProduct): Promise<Product> => {
    const res = await fetch(BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
    })
    
    if(!res.ok){
        throw new Error("Error al crear el producto.");
    }
    const results = await res.json();
    return results;
}

export const deleteProductById = async (id: number): Promise<Product> => {
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: 'DELETE'
    });

    if (!res.ok) {
        throw new Error("Error al eliminar el producto.");
    }
    const results = await res.json();
    return results;
}