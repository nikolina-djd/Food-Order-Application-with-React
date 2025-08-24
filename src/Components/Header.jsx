import { useRef, useContext } from 'react';
import logo from "../assets/logo.jpg"
import CartModal from './CartModal.jsx';
import { CartContext } from '../store/shopping-cart-context.jsx';
import CheckOutModal from './CheckOutModal.jsx';


export default function Header() {
  const modal = useRef();
  const checkOutModal = useRef();
  const { mealItems } = useContext(CartContext);

  const cartQuantity = mealItems.length;

  function handleOpenCartClick() {
    modal.current.open();
  }

 function handleOpenCheckOut() {
  checkOutModal.current.open();
 }

  let modalActions = <button>Close</button>;

  if (cartQuantity > 0) {
    modalActions = (
    <div className="modal-actions">
        <button className='text-button'>Close</button>
        <button className='button' onClick= {handleOpenCheckOut}>Checkout</button>
      </div>
    );
  }

  return (
    <>
    
      <CartModal ref={modal} actions={modalActions} />
      <CheckOutModal ref={checkOutModal}/>
      <header id="main-header">
        <div id="title">
           <img src={logo} alt="logo for online food-store" />
          <h1>React Food</h1>
         
        </div>
        <p>
          <button className='button' onClick={handleOpenCartClick}>Cart ({cartQuantity})</button>
        </p>
      </header>
    </>
  );
}
