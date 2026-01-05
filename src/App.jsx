import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import MenuBar from './MenuBar'
import Landingpage from './Landingpage'
import Products from './Products'
import CartItems from './CartItems'

function App() {
  const [cartItems, setCartItems] = useState([])

  const addToCart = (product) => {
    const exists = cartItems.find(item => item.id === product.id)

    if (exists) {
      setCartItems(
        cartItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      )
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }])
    }
  }

  const increaseQty = (id) => {
    setCartItems(
      cartItems.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  const decreaseQty = (id) => {
    setCartItems(
      cartItems.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    )
  }

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  return (
    <>
      <MenuBar cartCount={cartItems.length} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Landingpage />
              <Products
                addToCart={addToCart}
                cartItems={cartItems}
                removeFromCart={removeFromCart}
              />
            </>
          }
        />

        <Route
          path="/cart"
          element={
            <CartItems
              cartItems={cartItems}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeFromCart={removeFromCart}
            />
          }
        />
      </Routes>
    </>
  )
}

export default App



