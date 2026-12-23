import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import products from "../data";
import "./Shop.css";
function Wishlist(){ const { wish, toggleWish } = useWishlist(); 
const items = products.filter((p)=>wish.includes(p.id)); if(items.length===0) 
return (
<div className="page" style={{textAlign:"center", padding:"40px"}}><h2>Wishlist Empty ❤️</h2><Link to="/shop"><button className="buy-btn" style={{width:"200px"}}>Go To Shop</button></Link></div>);
 return (<div className="page"><h2>My Wishlist ❤️ ({items.length})</h2><div className="shop-grid">{items.map((p)=>(<div key={p.id} className="shop-card"><Link to={`/product/${p.id}`}><img src={p.img} alt={p.name} /></Link><Link to={`/product/${p.id}`} className="p-name">{p.name}</Link><p>₹{p.price}</p><button className="buy-btn" onClick={()=>toggleWish(p.id)}>Remove ❌</button></div>))}</div></div>); }
export default Wishlist;