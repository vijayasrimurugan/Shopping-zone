import {Routes,Route} from "react-router-dom";
import {WishlistProvider} from "./context/WishlistContext";
import {CartProvider} from "./context/CartContext";
import Header from "./Header";
import Footer from "./Footer";
import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import Categories from "./Pages/Categories";
import ProductDetail from "./Pages/ProductDetail";
import User from "./Pages/User";
import Wishlist from "./Pages/Wishlist";
import Cart from "./Pages/Cart";
import Admin from "./Pages/Admin";
import "./App.css";
const App=()=>{
return(
<CartProvider>
<WishlistProvider>
<Header/>
<Routes>
<Route path="/" element={<Home/>}/>
<Route path="/shop" element={<Shop/>}/>
<Route path="/category" element={<Categories/>}/>
<Route path="/catagory" element={<Categories/>}/>
<Route path="/product/:id" element={<ProductDetail/>}/>
<Route path="/user" element={<User/>}/>
<Route path="/wishlist" element={<Wishlist/>}/>
<Route path="/cart" element={<Cart/>}/>
<Route path="/admin" element={<Admin/>}/>
<Route path="/addpro" element={<Admin/>}/>
</Routes>
<Footer/>
</WishlistProvider>
</CartProvider>
);
};
export default App;