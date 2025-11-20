// import { useSelector, useDispatch } from "react-redux";
// import type { RootState } from "../redux/store";
// import { useState, useEffect} from "react";
// import useShop from "../hook/ShopFetch";
import {useNavigate} from "react-router-dom"
// import { AdminSlice } from "../redux/slices/ProductSlice";

// const dispatch = useDispatch();
const navigate = useNavigate();

const handleClick = () => {
    navigate("/store");
};

const Login = () => {

  return(
    <>
  <input type="text" 
  placeholder="Write your name:"

  />
   <button onClick={handleClick}>Manager</button>
   <button onClick={handleClick}>Customer</button>
  </>
  )
 
};

export default Login;