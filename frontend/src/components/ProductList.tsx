import React from 'react'
import type { Product } from '../types'
import { formatPrice } from '../utils/FormatPrice'
import { AiFillProduct } from 'react-icons/ai'

interface Props {
  products: Product[]
  onDelete: (id: string) => void
}

const ProductList: React.FC<Props> = ({ products, onDelete }) => {
  // Grouper les produits par catégorie
  const categories = Array.from(
    new Set(products.map(product => product.category))
  )

  return (
    <div className='relative'>
      <div className='flex items-center justify-center gap-2 mb-8'>
        <AiFillProduct className='text-blue-500 text-4xl' />
        <h2 className='text-2xl font-light uppercase text-blue-500'>Liste des produits</h2>
      </div>
      {categories.map(category => (
        <div key={category} className='relative border border-blue-500 rounded-2xl max-w-6xl py-6 px-8 mb-8'>
          <h3 className='absolute top-[-16px] bg-white px-4 text-xl text-blue-500 font-medium capitalize mb-3'>{category}</h3>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12'>
            {products
              .filter(product => product.category === category)
              .map(product => (
                <div
                  key={product.id}
                  className='bg-blue-200 border border-blue-300 shadow-md rounded-xl p-4 flex flex-col justify-between'
                >
                  <div>
                    <h4 className='text-lg font-semibold text-center text-gray-800'>
                      {product.name}
                    </h4>
                    <p className='text-center text-gray-600'>
                      Prix :{' '}
                      <span className='font-medium text-green-600'>
                        {formatPrice(product.price)} Ar
                      </span>
                    </p>
                    <p className='text-center text-gray-600'>
                      Stock :{' '}
                      <span className='font-medium'>{product.stock}</span>
                    </p>
                  </div>
                  <button
                    onClick={() => onDelete(product.id)}
                    className='mt-4 border border-red-500 text-red-500 hover:bg-red-600 hover:text-white text-sm px-4 py-2 cursor-pointer rounded'
                  >
                    Supprimer
                  </button>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default ProductList