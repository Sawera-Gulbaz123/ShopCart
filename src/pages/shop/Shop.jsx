import React from 'react'
import { PRODUCTS } from '../../product'
import Product from './Product'
import './Shop.css'
export default function Shop() {
  return (
    <div className='shop'>
        <div className="shopTitle">
            MINI CART SHOP
        </div>
        <div className="products">
            {PRODUCTS.map((products)=>{
                return(
                    <Product key={products.id} data={products}/>
                )
            })}
        </div>
      
    </div>
  )
}
