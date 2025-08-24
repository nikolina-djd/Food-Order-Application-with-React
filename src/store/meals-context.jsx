import { createContext, useState, useEffect } from 'react';



export const MealContext= createContext();


export default function MealContextProvider({ children }) {
      const [meals, setMeals] = useState([]);
      const [isFetching, setIsFetching] = useState(false);
      const [errorLoading, setErrorLoading] = useState("undefined");
      
  useEffect(() => {
       
      const fetchData = async () => {
          setIsFetching(true);
        try {
          const response = await fetch('http://localhost:3000/meals');
          const meals = await response.json();
          setMeals(meals);
           if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
  
  
        } catch (error) {
          setErrorLoading({
            message:
              error.message || 'Could not fetch menu, please try again later.',
          });
        } finally {
          setIsFetching(false);
        }
      };
  
      fetchData();
    }, []);
  
    function handleError() {
       setErrorLoading(null)
    }

  return (
    <MealContext.Provider value={{meals, isFetching, errorLoading, handleError}}>{children}</MealContext.Provider>
  );
}
