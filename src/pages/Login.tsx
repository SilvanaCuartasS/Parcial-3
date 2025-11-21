import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useState} from "react";
// import useShop from "../hook/ShopFetch";
import {useNavigate} from "react-router-dom"
import { setNameState } from "../redux/slices/UserSlice";
// import { AdminSlice } from "../redux/slices/ProductSlice";



const Login = () => {

const navigate = useNavigate();
const dispatch = useDispatch();

const [inputValue, setInputValue] = useState("");

 const name = useSelector((state: RootState) => state.auth.name);

const handleClick = () => {
    navigate("/store");
};

const handleName = () => {
    dispatch(setNameState(inputValue));
};

console.log(inputValue);


  return(
    <>
    <h2>{name}</h2>
  <input type="text" 
  placeholder="Write your name"
  value={inputValue}
   onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setInputValue(e.target.value)
        }
  />
    <button onClick={handleName}>Save name</button>
   <button onClick={handleClick}>Manager</button>
   <button onClick={handleClick}>Customer</button>
  </>
  )
 
};

export default Login;