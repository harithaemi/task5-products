import React from 'react'
import deleteIcon from './assets/deleteicon.svg'
const CartItems = ({ productslist, removeFromCart }) => {
      let totalPrice = 0
  productslist.forEach(item => {
    totalPrice += item.price
  })
  return (
    <div>
       <div className='flex m-5 m-28 flex-wrap gap-4 justify-center '>
     {productslist.map(items=>(
         <div className='w-3xl h-30 flex  p-4 items-center justify-center bg-gray-100 rounded-2xl drop-shadow-sm'  key={items.id} >
<img  src={items.image}  alt={items.title} className="h-20 mx-auto object-contain" />
<h1>{items.title}</h1>
<h2 className='text-amber-800 text-2xl '>$ {items.price}</h2>
<button className='bg-red-100 cursor-pointer rounded-xl' onClick={() => removeFromCart(items.id)} >
    <img src={deleteIcon} className='w-6 m-4 text-red-400' /></button>
      </div>
     ))}
    
    </div>
     <div className='flex h-30 drop-shadow-sm justify-center  '>
        <h1 className='text-5xl text-amber-800'>Total :  $ {totalPrice.toFixed(2)}</h1>
     </div>
   </div>
  )
}

export default CartItems
