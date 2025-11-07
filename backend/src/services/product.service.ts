// product.service.ts
import { Product } from '../models/product.model'
import { v4 as uuidv4 } from 'uuid'
import { initialProducts } from '../data/product.data'

let products: Product[] = [...initialProducts]

export const getAllProducts = (): ReadonlyArray<Product> => [...products]

export const addProduct = (product: Omit<Product, 'id'>): Product => {
    const newProduct: Product = { id: uuidv4(), ...product }
    products.push(newProduct)
    return newProduct
}

export const deleteProduct = (id: string): boolean => {
    const initialLength = products.length
    products = products.filter(product => product.id !== id)
    return products.length < initialLength
}

export const findProductById = (id: string): Product | undefined => products.find(product => product.id === id)