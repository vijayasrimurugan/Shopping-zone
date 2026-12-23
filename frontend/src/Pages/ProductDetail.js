import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import products from "../data";
import "./ProductDetail.css";
function ProductDetail(){
const { id } = useParams();
const { wish, toggleWish } = useWishlist();
const { addToCart } = useCart();
const [selectedSize, setSelectedSize] = useState("");
const [notify, setNotify] = useState("");
const p=products.find((x)=>x.id===Number(id));
if(!p) return <p>Product not found</p>;
const handleSizeClick = (s)=>{
const avail=p.availableSizes || p.sizes;
if(avail.length>0 && !avail.includes(s)){ setNotify(`Size ${s} Not Available in ${p.name}`); 
setSelectedSize(""); return; }
setNotify(""); setSelectedSize(s);
};
const related = products.filter((x)=>x.category===p.category && x.id!==p.id).slice(0,4);
return (<div className="detail-page"><div className="detail-top"><img src={p.img} alt={p.name} className="detail-img" /><div><h1>{p.name}</h1><p>{p.desc}</p><h2>₹{p.price} <s>₹{p.oldPrice}</s></h2><p>Category: {p.category} | Stock: {p.stock}</p>
{p.sizes.length>0 && (<div>
<p><b>Select Size: {selectedSize ? selectedSize : "Please Select"}</b></p>
<div style={{display:"flex", gap:"8px", flexWrap:"wrap", margin:"10px 0"}}>{p.sizes.map((s)=>{ const isAvail=(p.availableSizes||p.sizes).includes(s); return <button key={s} onClick={()=>handleSizeClick(s)} style={{padding:"10px 16px", border: selectedSize===s ? "2px solid black" : "1px solid #ccc",
background: !isAvail ? "#eee" : selectedSize===s ? "black" : "white", color: !isAvail ? "#999" : selectedSize===s ? "white" : "black", textDecoration: !isAvail ? "line-through" : "none", borderRadius:"8px", cursor:"pointer", fontWeight:"bold"}}>{s}{!isAvail ? " ✕" : ""}</button> })}</div>{notify && 
<p style={{color:"red", fontWeight:"bold", background:"#ffe0e0", padding:"10px", borderRadius:"8px"}}>⚠️ {notify} <button onClick={()=>alert("Notify On!")}>Notify Me</button></p>}</div>)}
<button className="buy-btn" onClick={()=>addToCart(p, selectedSize)}>Add to Bag {selectedSize ? `- Size ${selectedSize}` : ""}</button><button onClick={()=>toggleWish(p.id)} style={{marginLeft:"10px", padding:"12px"}}>{wish.includes(p.id) ? "❤️ Wishlisted" : "🤍 Wishlist"}</button></div></div>
<h2>You May Also Like</h2><div className="shop-grid">{related.map((x)=>(<div key={x.id} className="shop-card"><Link to={`/product/${x.id}`}><img src={x.img} alt={x.name} style={{width:"100%"}} /></Link><Link to={`/product/${x.id}`} className="p-name">{x.name}</Link><p>₹{x.price}</p></div>))}</div></div>);
}
export default ProductDetail;