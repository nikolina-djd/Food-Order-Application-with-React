import { createContext, useReducer, useContext, useState } from 'react';

import { MealContext } from './meals-context';

export const CartContext = createContext({
  items: [],
  addItemToCart: () => {},
  updateItemQuantity: () => {},
  submitted: false,
  handleClick:() => {},
  handeSuccessNotification:() =>{},
});



 

export default function CartContextProvider({ children }) {
  
   const {meals} = useContext(MealContext);
   const [submitted, setSubmited] = useState(false);
  const [shoppingCartState, shoppingCartDispatch] = useReducer(
    shoppingCartReducer,
    {
      items: [],
    }
  );

  

  function shoppingCartReducer(state, action) {

  if (action.type === 'ADD_ITEM') {
    const updatedItems = [...state.items]; 
 
    const existingCartItemIndex = updatedItems.findIndex(
      (cartItem) => cartItem.id === action.payload
    );
    const existingCartItem = updatedItems[existingCartItemIndex];

    if (existingCartItem) {
      const updatedItem = {
        ...existingCartItem,
        quantity: existingCartItem.quantity + 1,
      };
      updatedItems[existingCartItemIndex] = updatedItem;
    } else {
      const product = meals.find(  
        (product) => product.id === action.payload
      );
  

      updatedItems.push({
        id: action.payload,
        mealName: product.name,
        price: product.price,
        quantity: 1,
      });
    }
      
    return {
      ...state, // not needed here because we have only one value
      items: updatedItems,
    };
  }

    
  if (action.type === 'UPDATE_ITEM') {
    const updatedItems = [...state.items];
      const updatedItemIndex = updatedItems.findIndex(
        (item) => item.id === action.payload.productId
      );

      const updatedItem = {
        ...updatedItems[updatedItemIndex],
      };

      updatedItem.quantity += action.payload.amount;

      if (updatedItem.quantity <= 0) {
        updatedItems.splice(updatedItemIndex, 1);
      } else {
        updatedItems[updatedItemIndex] = updatedItem;
      }

      return {
        items: updatedItems,
      };
  }

 if(action.type === "EMPTY_ARRAY"){
  let updatedItems = [...state.items]
  updatedItems = [];
  return {
    items: updatedItems,
  }
 }

  return state;
}


  

  function handleAddItemToCart(id) {
    shoppingCartDispatch({
      type: 'ADD_ITEM',
      payload: id,
    });
  }

  function handleUpdateCartItemQuantity(productId, amount) {
    shoppingCartDispatch({
      type: 'UPDATE_ITEM',
      payload: {
        productId,
        amount
      }
    });
  }
 
  function handleCartReset() {
    shoppingCartDispatch({ type: 'EMPTY_ARRAY' });
  };


    function handeSuccessNotification(value) {
      setSubmited(value)    
  }

  function handleClick () {
    handeSuccessNotification(false);
    handleCartReset();
};



  

  const ctxValue = {
    mealItems: shoppingCartState.items,
    addItemToCart: handleAddItemToCart,
    updateItemQuantity: handleUpdateCartItemQuantity,
   formSubmitted:submitted, 
   handleSuccesNotificationAndCartReset: handleClick,
  handleSuccessNotification: handeSuccessNotification,
  };

  return (
    <CartContext.Provider value={ctxValue}>{children}</CartContext.Provider>
  );
}
