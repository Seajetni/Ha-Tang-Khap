import React from 'react';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import './Cart.scss';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, resetCart, addToCart } from '../../../redux/cartReducer';

export const Cart = () => {
  const products = useSelector(state => state.cart.products);
  const dispatch = useDispatch();

  const totalPrice = () => {
    let total = 0;
    products.forEach(item => {
      total += item.quantily * item.price;
    });
    return total.toFixed(2);
  };



  return (
    <div className='cart'>
      <h1>Products in Your Cart</h1>
      {Array.isArray(products) && products.length > 0 ? (
        products.map(item => (
          <div className='item' key={item.id}>
            <img src={"http://localhost:1337" + item.img} alt='' />
            <div className='details'>
              <h1>{item.title}</h1>
              <p>{item.desc?.substring(0, 100)}</p>
              <div className='price'>
                {item.quantily} x {item.price}บาท
              </div>
              <div>
                <DeleteOutlinedIcon
                  className='delete'
                  onClick={() => dispatch(removeItem(item.id))}
                />
              </div>
            </div>
          </div>
        ))
      ) : (
        <p>No products in the cart.</p>
      )}
      <div className='total'>
        <span>SUBTOTAL</span>
        <span>{totalPrice()} บาท</span>
      </div>
      <button>PROCEED TO CHECKOUT</button>
      <span className='reset' onClick={() => dispatch(resetCart())}>
        Reset Cart
      </span>
    </div>
  );
};
