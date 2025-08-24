import {  useContext, useRef, useState } from 'react';
import { CartContext } from '../store/shopping-cart-context';



export default function CheckOutForm() {

const { mealItems,  formSubmitted, handleSuccessNotification} = useContext(CartContext); 
const items = mealItems.map(({ id, image, ...rest }) => rest);

  const formRef = useRef(null);
  console.log(items)

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(formRef.current);
    const customer = Object.fromEntries(formData.entries());

    const orderData = {
    order: {
      items, 
     customer
    }  
    };

     console.log(orderData)
    if (!customer.email || customer.email.trim() === '' || !customer.email.includes("@") ) {
  alert('Email is required,. Please provide a valid email');
  return;
}



    try {
      const res = await fetch('http://localhost:3000/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
        
      });
      formRef.current.reset();
      const result = await res.json();
      console.log('Server response:', result);
    } catch (err) {
      console.error('Submission failed:', err);
    }
    
  };



  return (
    <div>
      <form ref={formRef} onSubmit= {handleSubmit}>
          <p className="control">
            <label htmlFor="fullname">Full Name</label>
            <input
              type="text"
              id="fullname"
              name="name"  
              required
            />

          </p>

          <p className="control">
            <label htmlFor="email">E-Mail Address</label>
            <input
              type="email"
              id="email"
              name="email"   
              required
            />
          </p>
       
    
        <p className="control">
          <label htmlFor="street">Street</label>
             <input
              type="text"
              id="street"
              name="street"
              required
            />
        </p>
        <div className='control-row'>
          <p className="control">
          <label htmlFor="street">Postalcode</label>
             <input
              type="number"
              id="postalcode"
              name="postal-code"
              required
            />
        </p>
          <p className="control">
          <label htmlFor="city">City</label>
             <input
              type="text"
              id="city"
              name="city"
              required
            />
        </p>
        
        </div>
        
        {formSubmitted && <div className='success'><p>Your order has been submitted successfully!</p></div>}
      
     <div className="modal-actions">
        <button className='button' type='Submit' onClick={()=>handleSuccessNotification(true)}>Submit</button>
      </div>
      </form>
    </div>
  );
}

