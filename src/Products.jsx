import React, { useEffect, useState } from 'react'

const Products = ({ addToCart, cartItems, removeFromCart }) => {
  const [productslist, setProductsList] = useState([])

  const fetchData = async () => {
    const res = await fetch("https://fakestoreapi.com/products")
    const data = await res.json()
    setProductsList(data)
  }

  useEffect(() => { fetchData() }, [])

  const isInCart = (id) => {
    return cartItems.some(item => item.id === id)
  }

  return (
    <div className='flex m-28 flex-wrap gap-4 justify-center'>
      {productslist.map(items => {
        const added = isInCart(items.id)

        return (
          <div key={items.id} className='w-60 p-4 flex flex-col bg-gray-100 rounded-2xl justify-center '>
            <img src={items.image} className="h-44 mx-auto object-contain" />
            <h1>{items.title}</h1>
            <h2 className='text-amber-800 text-2xl'>$ {items.price}</h2>
<button
  className={`m-2 p-2 rounded-xl text-white cursor-pointer
    ${added ? 'bg-red-400 hover:bg-red-500' : 'bg-blue-400 hover:bg-blue-500'}
  `}
  onClick={() =>
                added
                  ? removeFromCart(items.id) : addToCart(items)
              }
               >
              {added ? 'Remove from cart' : 'Add to cart'}
</button>
          </div>
        )
      })}
    </div>
  )
}

export default Products

