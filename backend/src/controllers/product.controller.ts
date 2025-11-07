import { Request, Response } from "express"
import * as ProductService from "../services/product.service"

// Récupération des produits
export const getProducts = (req: Request, res: Response) => {
    const products = ProductService.getAllProducts()
    res.json(products)
}

// Création d'un produit avec validation complète
export const createProduct = (req: Request, res: Response) => {
    const { name, category, price, stock } = req.body

    const errors: string[] = []

    // Vérification des champs requis
    if (!name) errors.push("Le nom du produit est requis.")
    if (!category) errors.push("La catégorie du produit est requise.")
    if (price == null) errors.push("Le prix du produit est requis.")
    if (stock == null) errors.push("Le stock du produit est requis.")

    // Validation des types et des valeurs
    if (name && (typeof name !== "string" || name.trim() === ""))
        errors.push("Le nom du produit doit être une chaîne non vide.")
    if (price != null && typeof price !== "number")
        errors.push("Le prix du produit doit être un nombre.")
    else if (typeof price === "number" && price < 0)
        errors.push("Le prix ne peut pas être négatif.")
    if (stock != null && typeof stock !== "number")
        errors.push("Le stock du produit doit être un nombre.")
    else if (typeof stock === "number" && (!Number.isInteger(stock) || stock < 0))
        errors.push("Le stock doit être un entier positif ou nul.")

    if (errors.length > 0) {
        res.status(400).json({ errors })
    }

    const newProduct = ProductService.addProduct({ name, category, price, stock })
    res.status(201).json(newProduct)
}

// Suppression d'un produit avec vérification
export const removeProduct = (req: Request, res: Response) => {
    const { id } = req.params

    if (!id || typeof id !== "string" || id.trim() === "") {
        res.status(400).json({ error: "L'identifiant du produit doit être une chaîne non vide." })
    }

    const success = ProductService.deleteProduct(id)

    if (!success) {
        res.status(404).json({ error: "Produit non trouvé. Suppression impossible." })
    }

    res.status(200).json({ message: "Le produit a été supprimé avec succès." })
}