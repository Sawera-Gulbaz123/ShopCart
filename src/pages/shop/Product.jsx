import React, { useContext } from 'react'
import { ShopContext } from '../../context/shop-context';
export default function Product(props) {
    const {addToCart, cartItems,getTotalCartAmount }=useContext(ShopContext);
    const {id, productName, price, productImage}=props.data;
    const cartItemsCount=cartItems[id];
  return (
    <div className="product">
      <img src={productImage} alt="image" />
      <div className="description">
        <p>
          <b>{productName}</b>
        </p>
        <p>${price}</p>
      </div>
      <button
        className="addToCartBttn"
        onClick={() => {
          addToCart(id);
        }}
      >
        Add To Cart{" "}
        {cartItemsCount > 0 && (
          <span className="cartCount">{cartItemsCount}</span>
        )}
      </button>
    </div>
  );
}
