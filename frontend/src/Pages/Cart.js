import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Shop.css";
function Cart(){
const { cart, removeFromCart, changeQty, total } = useCart();
if(cart.length===0) return (<div className="page" style={{textAlign:"center", padding:"40px"}}><h2>Bag Empty 🛍️</h2><Link to="/shop"><button className="buy-btn" style={{width:"200px"}}>Go To Shop</button></Link></div>);
return (<div className="page" style={{maxWidth:"900px", margin:"auto", padding:"20px"}}><h2>My Bag ({cart.length})</h2>{cart.map((p)=>(<div key={p.key} style={{display:"flex", gap:"20px", border:"1px solid #ddd", padding:"15px", borderRadius:"12px", margin:"15px 0", alignItems:"center"}}><img src={p.img} alt={p.name} style={{width:"100px", height:"100px", objectFit:"cover", borderRadius:"10px"}} /><div style={{flex:1}}><h3>{p.name}</h3>{p.size && <p><b>Size: {p.size}</b></p>}<p>₹{p.price} x {p.qty} = <b>₹{p.price*p.qty}</b></p><div style={{display:"flex", gap:"10px", marginTop:"10px"}}><button onClick={()=>changeQty(p.key,"minus")}>-</button><span>{p.qty}</span><button onClick={()=>changeQty(p.key,"plus")}>+</button><button onClick={()=>removeFromCart(p.key)} style={{color:"red"}}>Remove ❌</button></div></div></div>))}<h2>Total: ₹{total}</h2><button className="buy-btn" onClick={()=>alert("Order Placed! Total ₹"+total)}>Checkout ✅</button></div>);
}
export default Cart;