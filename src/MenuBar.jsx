import React from 'react'
import redLogo from './assets/redlogo.png'
import cart from './assets/cart.png'
const MenuBar = ({ cartCount, goToCart, goToProducts }) => {
  return (
    <div className='h-16  flex drop-shadow-sm mx-6 justify-between bg-gray-100 ' >
        <div className='w-7xl flex items-center cursor-pointer'   onClick={goToProducts}>
 <img src={redLogo} className='w-12'/>
      <h1 className='text-2xl text-amber-950'>Online Shopping</h1>
        </div>
        <div className=' flex items-center gap-2 cursor-pointer'  onClick={goToCart}>
 <img src={cart} className='w-7' />
 <div className='rounded-full w-7 h-7 flex items-center justify-center p-2 bg-amber-950 text-white '>
<p>  {cartCount}</p>
 </div>
      <h1 className='text-xl text-amber-900'>cart items</h1>
        </div>
    </div>
  )
}

export default MenuBar
