import { Product } from '../models/product.model'
import { v4 as uuidv4 } from 'uuid'

export const initialProducts: Product[] = [
    { id: uuidv4(), name: "MacBook Pro", category: "Ordinateur portable", price: 2304999, stock: 5 },
    { id: uuidv4(), name: "Dell XPS 13", category: "Ordinateur portable", price: 150780, stock: 8 },
    { id: uuidv4(), name: "HP Spectre x360", category: "Ordinateur portable", price: 140530, stock: 7 },
    { id: uuidv4(), name: "Lenovo ThinkPad X1", category: "Ordinateur portable", price: 1604530, stock: 6 },
    { id: uuidv4(), name: "Asus ZenBook", category: "Ordinateur portable", price: 139400, stock: 9 },
    { id: uuidv4(), name: "iPhone 14", category: "Smartphone", price: 299090, stock: 15 },
    { id: uuidv4(), name: "Samsung Galaxy S23", category: "Smartphone", price: 1395030, stock: 20 },
    { id: uuidv4(), name: "Google Pixel 8", category: "Smartphone", price: 1289900, stock: 18 },
    { id: uuidv4(), name: "OnePlus 11", category: "Smartphone", price: 1850300, stock: 12 },
    { id: uuidv4(), name: "Xiaomi 13 Pro", category: "Smartphone", price: 1799000, stock: 10 }
]