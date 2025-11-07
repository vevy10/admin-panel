import express from 'express'
import cors from 'cors'
import productRoutes from './routes/product.routes'

const app = express()
const PORT = 3000

app.use(cors({}))

app.use(express.json())
app.use("/products", productRoutes)

app.listen(PORT, () => {
    console.log(`API disponible sur http://localhost:${PORT}`)
})