import React from 'react'
import List from './List'
import Cart from './Cart'

function ShoppingCart() {
  return (
    <div className="container   bg-white  shadow-xl  rounded p-5 mx-auto mt-5 w-[70%]">
      <h1 className="text-3xl font-bold text-center "><span>🛍️</span>Shopping Cart 
</h1>
      <List />
      <Cart/>
    </div>
  )
}

export default ShoppingCart