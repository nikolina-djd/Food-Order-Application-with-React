import {useContext} from "react";
import { MealContext } from "../store/meals-context";
import {CartContext}  from  "../store/shopping-cart-context"

export default function Meal({loadingText, fallbackText}) {

    const {meals, isFetching} = useContext(MealContext);
   const {addItemToCart} = useContext(CartContext)
    
    return (<section >
        {isFetching && <p className="fallback-text">{loadingText}</p>}
        {!isFetching && meals.length === 0 && <p className="fallback-text">{fallbackText}</p>}
        {!isFetching && meals.length > 0 && (
         <ul id="meals"> {meals.map((meal)=>(<li key={meal.id} className="meal-item">
            <article>
                <img src={`http://localhost:3000/${meal.image}`} alt={meal.name} />
                <div>
                    <h3 className="">{meal.name}</h3>
                    <span className="meal-item-price">{meal.price}</span>
                    <p className="meal-item-description">{meal.description}</p>
                </div>
                <p>
                <button className="button meal-item-actions" onClick= {()=>addItemToCart(meal.id)}> Add to chart</button>
                </p>
            </article>
         </li>))}   
         </ul>
        )}
    </section>
    )
}