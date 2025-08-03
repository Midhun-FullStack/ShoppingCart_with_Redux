import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  cart: [],
  total: 0
}
const shoppingCart = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const isExist = state.cart.find(item => item.id === action.payload.id)
      isExist ? isExist.quantity += 1 : state.cart.push({ ...action.payload, quantity: 1 })

    },
    removeFromCart: (state, action) => {
      const thatItem=state.cart.find(item => item.id === action.payload.id)
      state.total-=thatItem.quantity*thatItem.price
      state.cart = state.cart.filter((item => item.id !== action.payload.id))
      
    },
    updateTotal: (state, action) => {
    
        state.total += action.payload.quantity*action.payload.price
        console.log(action.payload)
        
      }

    }
  }
)
export const { addToCart, removeFromCart, updateTotal } = shoppingCart.actions
export default shoppingCart.reducer