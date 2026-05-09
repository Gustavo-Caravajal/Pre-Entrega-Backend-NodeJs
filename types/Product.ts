export type Product = {
    id: number | null,
    title: string,
    price: number,
    description: string,
    category: string,
    image: string
}

export type createdProduct = {
    title: string,
    price: number,
    category: string
} 