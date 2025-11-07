import React, { useState } from 'react'

interface Props {
  onAdd: (name: string, category: string, price: number, stock: number) => void
}

const AddProductForm: React.FC<Props> = ({ onAdd }) => {
  const [name, setName] = useState("")
  const [category, setCategory] = useState("")
  const [customCategory, setCustomCategory] = useState("")
  const [price, setPrice] = useState("")
  const [stock, setStock] = useState("")

  const selectedCategory =
    category === "Autre" ? customCategory.trim() : category.trim()

  const isFormInvalid =
    !name || !selectedCategory || !price || !stock

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isFormInvalid) return

    onAdd(name.trim(), selectedCategory, Number(price), Number(stock))
    setName("")
    setCategory("Ordinateur portable")
    setCustomCategory("")
    setPrice("")
    setStock("")
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative max-w-6xl bg-white py-6 px-4 rounded-xl shadow-md border border-blue-500"
    >
      <h2 className="absolute top-[-25px] left-4 border bg-white border-blue-500 rounded p-2 text-lg font-light text-blue-500 uppercase">
        Ajout de produit
      </h2>

      <div className="flex flex-wrap justify-center items-center gap-4 p-4">
        {/* Nom */}
        <div>
          <label className="block text-sm font-light text-gray-700 mb-1">Nom du produit :</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Ex: MacBook Pro"
            className="w-full px-4 py-2 border border-gray-300 rounded-md font-thin focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Catégorie */}
        <div>
          <label className="block text-sm font-light text-gray-700 mb-1">Catégorie :</label>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md font-thin focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Sélectionner une catégorie</option>
            <option value="Ordinateur portable">Ordinateur portable</option>
            <option value="Smartphone">Smartphone</option>
            <option value="Autre">Autre</option>
          </select>
        </div>

        {/* Champ catégorie personnalisée si "Autre" */}
        {category === "Autre" && (
          <div>
            <label className="block text-sm font-light text-gray-700 mb-1">Nouvelle catégorie :</label>
            <input
              type="text"
              value={customCategory}
              onChange={e => setCustomCategory(e.target.value)}
              placeholder="Ex: Accessoires"
              className="w-full px-4 py-2 border border-gray-300 rounded-md font-thin focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}

        {/* Prix */}
        <div>
          <label className="block text-sm font-light text-gray-700 mb-1">Prix (Ariary) :</label>
          <input
            type="number"
            value={price}
            onChange={e => setPrice(e.target.value)}
            placeholder="Ex: 4990000"
            min={0}
            className="w-full px-4 py-2 border border-gray-300 rounded-md font-thin focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Stock */}
        <div>
          <label className="block text-sm font-light text-gray-700 mb-1">Stock :</label>
          <input
            type="number"
            value={stock}
            onChange={e => setStock(e.target.value)}
            placeholder="Ex: 10"
            min={0}
            className="w-full px-4 py-2 border border-gray-300 rounded-md font-thin focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Bouton */}
        <div className='mt-6'>
          <button
            type="submit"
            disabled={isFormInvalid}
            className={`bg-blue-500 hover:bg-blue-700 text-white font-light py-2 px-4 rounded-lg shadow-md transform transition active:translate-y-1 active:shadow-inner ${
              isFormInvalid ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            Ajouter
          </button>
        </div>
      </div>
    </form>
  )
}

export default AddProductForm