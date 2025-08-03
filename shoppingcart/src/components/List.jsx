import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, updateTotal } from '../redux/CartSlice'

function List() {
  const testItems = useSelector(
    state => state.cartStore
  )
  const dispatch = useDispatch()
  const items = [
    {
      title: "Mango",
      price: 60,
      id: 0
    },
    {
      title: "Apple",
      price: 220,
      id: 1
    },
    {
      title: "Orange",
      price: 140,
      id: 2
    }
  ]
  useEffect(() => {

  }, [testItems])
  return (
    <div className=" ">
      <h1 className='text-medium font-bold  '>
        <span class="text-medium font-bold">🛒</span>
        Products</h1>
      <ul className="grid grid-cols-3 gap-12 ">
        {items.map(item => (
          <li key={item.id} className="bg-white-100  rounded shadow flex flex-col justify-between border p-5">
            <div>
              <h1 className="text-medium font-medium ">{item.title}</h1>
              <p className="text-gray-700 font-normal mb-3 "><span>₹</span>
                {item.price} Rs</p>
            </div>

            <button
              onClick={() => {
                dispatch(updateTotal({ ...item, quantity: 1 }));
                dispatch(addToCart({ ...item }));
              }}
              className=" bg-purple-500 hover:bg-blue-700 text-white py-1 rounded"
            >
              Add to cart
            </button>
          </li>
        ))}
      </ul>
    </div>

  )
}

export default List