import express from 'express'
import * as ProductController from '../controllers/product.controller'

const router = express.Router()

router.get("/", ProductController.getProducts)
router.post("/", ProductController.createProduct)
router.delete("/:id", ProductController.removeProduct)

export default router