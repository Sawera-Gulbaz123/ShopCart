import React, { useContext } from 'react'
import { ShopContext } from '../../context/shop-context'
import { useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../../product';
import Cartitem from './Cart-item';
import './Cart.css'
import cart from '../../assets/cart.png'
export default function Cart() {
    const {cartItems, getTotalCartAmount, checkout}=useContext(ShopContext);
    const totalAmount=getTotalCartAmount();
    const navigate = useNavigate();
    
  return (
    <div className='cart'>
        <div className='this'>
            This is your cart
        </div>
        <div className="cart">
            {PRODUCTS.map((product)=>{
                if(cartItems[product.id]!=0){
                    return <Cartitem data={product} />;
                }
            })}
        </div>
      {totalAmount>0 ?(
        <div className="checkout">
            <p>Subtotal: ${totalAmount}</p>
            <button onClick={()=>{navigate("/")}}>Continue Shopping</button>
            <button onClick={()=>{
                checkout();
                navigate("/")
            }}> 
                Checkout
            </button>
        </div>
      ):
      <div className='checkout'>
      <h1>Your Shopping Cart is Empty</h1>
      <button onClick={()=>{navigate("/")}}>Start Shopping</button>
      <img src={cart}/>
      </div> 
      }
    </div>
  )
}
