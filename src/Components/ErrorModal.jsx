import { createPortal } from "react-dom";
import { useRef, useEffect, useContext } from "react";
import { MealContext } from "../store/meals-context";

export default function ErrorModal({children}) {
  const { error, handleError} = useContext(MealContext);
    const dialog = useRef();

    useEffect(() => {
    if (error) {
      dialog.current.showModal();
    } else {
      dialog.current.close();
    }
  }, [error]);

    return createPortal(<dialog className="modal" ref={dialog} onClose={handleError}>
      {error ? children : null}
    </dialog>,
    document.getElementById('modal')

    )

    
}