import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'
import { ShoppingCart } from 'phosphor-react'

export default function Navbar() {
  return (
    
      <div className='navbar'>
      <div className='navbar2'>
      <p>TheShopMart</p>
      </div>
      <div>
      <div className="link">
        <Link to="/">Shop</Link>
        <Link to="contact">Contact</Link>
        <Link to="cart">
            <ShoppingCart size={32}/>
        </Link>
        </div>
        </div>
      </div>

  )
}
