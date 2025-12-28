import { useState } from 'react'
import './App.css'
import MenuBar from './MenuBar'
import Landingpage from './Landingpage'
import Products from './Products'
import CartItems from './CartItems'

function App() {
  const [cartItems, setCartItems] = useState([])
  const [page, setPage] = useState('products')

  const addToCart = (item) => {
    const updatedCart = [...cartItems, item]
    setCartItems(updatedCart)
 
  }

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id)
    setCartItems(updatedCart)
  }

  return (
    <>
      <MenuBar
        cartCount={cartItems.length}
        goToCart={() => setPage('cart')}
        goToProducts={() => setPage('products')}
      />

      {page === 'products' && <Landingpage />}

      {page === 'products' && (
        <Products addToCart={addToCart}   cartItems={cartItems} />
      )}

      {page === 'cart' && (
        <CartItems
          productslist={cartItems}
          removeFromCart={removeFromCart}
        />
      )}
    </>
  )
}

export default App

