

import {useNavigate} from "react-router-dom"
const Cart = () => {

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/store");
};

  return (
    <>
   <button onClick={handleClick}>Back to store</button>

    <p>Total:</p>
    <button>Delete item</button>
    <button>Finish buy</button>
   
   </>
    )
};

export default Cart;