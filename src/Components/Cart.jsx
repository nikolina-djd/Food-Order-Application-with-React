import { useContext, useRef } from 'react';
import CheckOutModal from './CheckOutModal.jsx';
import { CartContext } from '../store/shopping-cart-context.jsx';

export default function Cart() {
  const { mealItems, updateItemQuantity} = useContext(CartContext);
 
  const checkOutModal = useRef();
  const totalPrice = mealItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const formattedTotalPrice = `$${totalPrice.toFixed(2)}`;

  return (<>
    <CheckOutModal  ref={checkOutModal}/>
    <div id="cart">
      <h2>Your Cart </h2>
      {mealItems.length === 0 && <p>No items in cart!</p>}
      {mealItems.length > 0 && (
        <ul id="cart-items">
          { mealItems.map((item) => {
         

            return (
              <li key={item.id} className='cart-item'>
                <div>
                  <span>{item.mealName}</span>
                  <span> ({item.price})</span>
                </div>
                <div className="cart-item-actions">
                  <button onClick={() => updateItemQuantity(item.id, -1)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateItemQuantity(item.id, 1)}>
                    +
                  </button>
                </div>
              </li>
            );
          })}
          <p className="cart-total">
        Cart Total: <strong>{formattedTotalPrice}</strong>
      </p>
        </ul>
      )}
      
    </div>
    </>
  );
  
}
