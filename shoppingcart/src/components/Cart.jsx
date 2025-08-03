import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart, updateTotal } from '../redux/CartSlice'

export default function Cart() {
    const items = useSelector(
        state => state.cartStore.cart
    )
    const total = useSelector(
        state => state.cartStore.total
    )

    const dispatch = useDispatch()
    return (
        
        <div className="">
            <div className="">
                
                    <h2 className="text-xl font-bold text-right">Total: <span>₹</span>{total}</h2>
                     <h1 className='text-2xl font-semi-bold  '>
        <span class="text-xl">🧺</span>

        Cart</h1>
                </div>
            <div className="flex flex-col  justify-between ">


                <ul className="grid gap-9  ">
                    {items.map((item) => (
                        <li
                            key={item.id}
                            className="bg-white  rounded  shadow flex   justify-between"
                        >
                            <div>
                                <h1 ></h1>
                                <p className="text-gray-700 ">
                                    <span className="text-lg font-semibold  ">{item.title} : </span>₹{item.price}
                                    
                                </p>
                                <p className="text-gray-700 ">Quantity - {item.quantity}</p>
                            </div>
                            <div className=''>
                                <button
                                    className="bg-red-600 hover:bg-violet-700 text-white  rounded mt-3 mr-3 py-1 px-3"
                                    onClick={() =>
                                        dispatch(
                                            removeFromCart({
                                                id: item.id,
                                                price: item.price,
                                                quantity: item.quantity,
                                            })
                                        )
                                    }
                                >
                                    Remove
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>


                
            </div>
        </div>

    )
}
