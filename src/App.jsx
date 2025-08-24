import Header from "./Components/Header";
import CartContextProvider from "./store/shopping-cart-context";
import MealContextProvider from "./store/meals-context";
import {useContext} from  "react";
import { MealContext } from "./store/meals-context";
import Meal from "./Components/Meal";
import Modal from "./Components/ErrorModal";
 
function App() {
  
const {errorLoading}= useContext(MealContext) ?? {};
  return (
    <MealContextProvider>
      <CartContextProvider>
             <Modal>
                {errorLoading  && (
                  <Error
                    title="An error occurred!"    
                  />
                )}
              </Modal>
        <Header />
        <Meal  loadingText="Fetching menu..."
       fallbackText="No menu available."/>
      </CartContextProvider>
    </MealContextProvider>
    
  );
} 

export default App;
