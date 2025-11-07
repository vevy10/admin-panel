import React, { useEffect, useState } from 'react'
import axios from 'axios'
import type { Product } from '../types'
import ProductList from '../components/ProductList'
import AddProductForm from '../components/AddProductForm'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([])

  const fetchProducts = async () => {
    try {
        const response = await axios.get('http://localhost:3000/products')
        setProducts(response.data)
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur de chargement des produits')
    }
  }

  const addProduct = async (name: string, category: string, price: number, stock: number) => {
    try {
      const response = await axios.post('http://localhost:3000/products', { name, category, price, stock })
      setProducts(prev => [...prev, response.data])
      toast.success('Produit ajouté avec succès')
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erreur lors de l’ajout du produit')
    }
  }

  const removeProduct = async (id: string) => {
    try {
      const response = await axios.delete(`http://localhost:3000/products/${id}`)
      if (window.confirm('Êtes - vous sûr de supprimer le produit ?')) {
        setProducts(prev => prev.filter(p => p.id !== id))
        toast.success(response?.data?.message)
      }
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erreur lors de la suppression')
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <>
      <ToastContainer />
      <h1 className='w-full bg-blue-500 text-3xl font-bold text-center uppercase py-4 text-white'>Panneau d’administration</h1>
      <div className='flex justify-center px-4 py-10'>
        <AddProductForm onAdd={addProduct} />
      </div>
      <div className='p-5 flex justify-center'>
        <ProductList products={products} onDelete={removeProduct} />
      </div>
    </>
  )
}

export default HomePage