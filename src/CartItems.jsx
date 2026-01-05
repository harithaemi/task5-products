import React from 'react'
import deleteIcon from './assets/deleteicon.svg'

const CartItems = ({ cartItems, increaseQty, decreaseQty, removeFromCart }) => {
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const discount = totalPrice * 0.1
  const finalPrice = totalPrice - discount

  return (
    <div className="m-10">
      {cartItems.map(item => (
        <div
          key={item.id}
          className="flex items-center gap-6 bg-gray-100 p-4 rounded-xl mb-4"
        >
          <img src={item.image} className="h-20 object-contain" />

          <h1 className="flex-1">{item.title}</h1>

          <div className="flex items-center">
            <button
              className="px-3 py-1 bg-gray-300 rounded"
              onClick={() => decreaseQty(item.id)}
            >
              -
            </button>

            <span className="mx-3">{item.quantity}</span>

            <button
              className="px-3 py-1 bg-gray-300 rounded"
              onClick={() => increaseQty(item.id)}
            >
              +
            </button>
          </div>

          <h2 className="text-amber-700 font-bold">
            $ {(item.price * item.quantity).toFixed(2)}
          </h2>

          <button onClick={() => removeFromCart(item.id)}>
            <img src={deleteIcon} className="w-6" />
          </button>
        </div>
      ))}

      {cartItems.length > 0 && (
        <div className="text-right mt-10">
          <h2 className="text-xl">Subtotal: $ {totalPrice.toFixed(2)}</h2>
          <h2 className="text-xl text-green-700">
            Discount (10%): −$ {discount.toFixed(2)}
          </h2>
          <h1 className="text-3xl font-bold mt-2">
            Final Price: $ {finalPrice.toFixed(2)}
          </h1>
        </div>
      )}
    </div>
  )
}

export default CartItems

