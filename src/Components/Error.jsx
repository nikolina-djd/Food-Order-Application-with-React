 import { MealContext } from "../store/meals-context";
 import {useContext} from "react";


export default function Error({ title, message }) {
 
const { error, handleError} = useContext(MealContext);

  return (
    <div className="error">
      <h2>{title}</h2>
      <p>{error.message}</p>
     
        <div id="confirmation-actions">
          <button onClick={handleError}>
            Okay
          </button>
        </div>

    </div>
  );
}