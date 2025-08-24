import { forwardRef, useImperativeHandle, useRef, useContext } from 'react';
import { createPortal } from 'react-dom';
import CheckOutForm from './CheckoutForm';
import { CartContext } from '../store/shopping-cart-context';


const CheckOutModal = forwardRef(function Modal(
  {title}, ref
) {
  const dialog = useRef();

  useImperativeHandle(ref, () => {
    return {
      open: () => {
        dialog.current.showModal();
      },
    };
  });


   const {handleSuccesNotificationAndCartReset} = useContext(CartContext);
  return createPortal(
    <dialog id="modal" ref={dialog}  className='modal'>
      <h2>Checkout</h2>
      <p>Total Amount</p>
      <CheckOutForm />
      <form method="dialog">
       <div className='modal-actions'> 
         <button className='text-button' onClick={()=> handleSuccesNotificationAndCartReset()}>Close</button>
      </div>
      </form>
    </dialog>,
    document.getElementById('modal')
  );
});

export default CheckOutModal;
