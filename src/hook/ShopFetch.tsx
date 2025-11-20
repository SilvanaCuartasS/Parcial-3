import { useState, useEffect } from "react";

const useShop = () => {
    const [shop, setShop] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    //Option 1
    useEffect(() => {
    const ShopFetch = async () => {
      try {
        const datos = await fetch('https://fakestoreapi.com/products?limit=20').then((res) => res.json());
        setShop(datos);
      } catch (error) {
        setError("Have a mistake");
      } finally {
        setLoading(false);
      }
    }
    ShopFetch();
  },[])

  return { shop, error, loading }
}

export default useShop;