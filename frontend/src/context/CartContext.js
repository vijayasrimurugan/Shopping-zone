import { createContext, useContext, useState, useEffect } from "react";
const CartContext = createContext();
export const useCart=() => useContext(CartContext);
export function CartProvider({ children }) {
const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart") || "[]"));
useEffect(()=>{ localStorage.setItem("cart",JSON.stringify(cart)); }, [cart]);
const addToCart=(product, selectedSize) => {
if (product.sizes && product.sizes.length>0 && !selectedSize) { alert("Please select size first!"); return; }
if (product.availableSizes && product.availableSizes.length>0 && selectedSize && !product.availableSizes.includes(selectedSize)) { alert("Size "+selectedSize+" Not Available"); return; }
const key=product.id + "-" + (selectedSize || "NoSize");
const found = cart.find((x)=>x.key===key);
if (found) setCart(cart.map((x)=>x.key===key ? {...x, qty:x.qty+1} : x));
else setCart([...cart, {...product, key, size:selectedSize || "", qty:1}]);
alert(product.name + (selectedSize ? " Size "+selectedSize : "") + " Bag la add aayiduchu!");
};
const removeFromCart=(key) => setCart(cart.filter((x)=>x.key!==key));
const changeQty=(key,type) => setCart(cart.map((x)=>x.key===key ? {...x, qty: type==="plus" ? x.qty+1 : Math.max(1, x.qty-1)} : x));
const total=cart.reduce((sum,x)=>sum + x.price*x.qty, 0);
return <CartContext.Provider value={{ cart,addToCart,removeFromCart,changeQty,total }}>{children}</CartContext.Provider>;
}