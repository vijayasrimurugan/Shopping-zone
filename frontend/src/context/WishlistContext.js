import { createContext, useContext, useState, useEffect } from "react";
const WishlistContext = createContext();
export const useWishlist = () => useContext(WishlistContext);
export function WishlistProvider({ children }) {
const [wish, setWish] = useState(JSON.parse(localStorage.getItem("wish") || "[]"));
useEffect(()=>{ localStorage.setItem("wish", JSON.stringify(wish)); }, [wish]);
const toggleWish = (id) => { if (wish.includes(id)) setWish(wish.filter((x)=>x!==id));
 else setWish([...wish, id]); };
return <WishlistContext.Provider value={{ wish, toggleWish }}>{children}
</WishlistContext.Provider>;
}