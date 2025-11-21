// // import { useSelector, useDispatch } from "react-redux";
// import type { RootState } from "../redux/store";
// // import { useState, useEffect} from "react";
// import useShop from "../hook/ShopFetch";
import {useNavigate} from "react-router-dom"
// // import { ProductSlice } from "../redux/slices/ProductSlice";

// const dispatch = useDispatch();


// const {loading, shop, error} = useShop;

// const title = useSelector((state: RootState) => state.products.inventary);

const Store = () => {

    const navigate = useNavigate();

    const handleClick = () => {
    navigate("/login");
    };

    const handleClick2 = () => {
    navigate("/cart");
    };

    return (
    <>
   <button onClick={handleClick}>Back to login</button>
   <button onClick={handleClick2}>Go cart</button>
   
   </>
    )
   
};

export default Store;