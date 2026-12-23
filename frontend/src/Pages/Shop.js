import {useState,useEffect} from "react";
import {Link,useSearchParams} from "react-router-dom";
import {FaHeart,FaSearch,FaShoppingBag,FaEye,FaTag} from "react-icons/fa";
import {FiHeart} from "react-icons/fi";
import {useWishlist} from "../context/WishlistContext";
import {useCart} from "../context/CartContext";
import products from "../data";
import "./Shop.css";
const cats=["Watch","Men's Shoe","Women's Shoes","Premium Sunglass","Women's Bag","Wallet","Girls Dress","Makeup Products","Stationary Items","Women Dress","Boys Dress","Kitchen Items","Toys","Masala Items","Water Bottle","Jewellery"];
function Shop(){
const [searchParams]=useSearchParams();
const catFromUrl=searchParams.get("category")||"";
const searchFromUrl=searchParams.get("search")||"";
const [search,setSearch]=useState(searchFromUrl);
const [selectedCats,setSelectedCats]=useState(catFromUrl?[catFromUrl]:[]);
const {wish,toggleWish}=useWishlist();
const {addToCart}=useCart();
useEffect(()=>{setSearch(searchParams.get("search")||"");},[searchParams]);
useEffect(()=>{const c=searchParams.get("category");if(c){setSelectedCats([c]);}},[searchParams]);
const adminProducts=JSON.parse(localStorage.getItem("adminProducts")||"[]");
const allProducts=[...products,...adminProducts];
const toggleCat=(c)=>{if(selectedCats.includes(c)){setSelectedCats(selectedCats.filter((x)=>x!==c));}else{setSelectedCats([...selectedCats,c]);}};
const filtered=allProducts.filter((p)=>(selectedCats.length===0||selectedCats.includes(p.category))&&p.name.toLowerCase().includes(search.toLowerCase()));
return(
<div className="page">
<h1>Shop</h1>
<p>{filtered.length} Products Found</p>
<div style={{display:"flex",alignItems:"center",gap:"10px",border:"1px solid #ccc",borderRadius:"8px",padding:"0 12px",margin:"15px 0",background:"white"}}>
<FaSearch/>
<input placeholder="Search Product..." value={search} onChange={(e)=>setSearch(e.target.value)} style={{padding:"12px",width:"100%",border:"none",outline:"none"}}/>
</div>
<div style={{display:"flex",flexWrap:"wrap",gap:"8px",marginBottom:"20px"}}>
<button onClick={()=>setSelectedCats([])} style={{padding:"8px 14px",background:selectedCats.length===0?"black":"white",color:selectedCats.length===0?"white":"black",border:"1px solid #ccc",borderRadius:"20px",cursor:"pointer"}}>All</button>
{cats.map((c)=>(
<button key={c} onClick={()=>toggleCat(c)} style={{padding:"8px 14px",background:selectedCats.includes(c)?"black":"white",color:selectedCats.includes(c)?"white":"black",border:"1px solid #ccc",borderRadius:"20px",cursor:"pointer"}}>{c}</button>
))}
</div>
{filtered.length===0&&<p style={{textAlign:"center",padding:"40px"}}>No Product Found </p>}
<div className="shop-grid">
{filtered.map((p)=>(
<div key={p.id} className="shop-card">
<div className="img-box">
<Link to={`/product/${p.id}`}><img src={p.img} alt={p.name} onError={(e)=>{e.target.src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500";}}/></Link>
<span onClick={()=>toggleWish(p.id)} className={wish.includes(p.id)?"heart active":"heart"}>{wish.includes(p.id)?<FaHeart color="red"/>:<FiHeart/>}</span>
</div>
<Link to={`/product/${p.id}`} className="p-name">{p.name}</Link>
<p style={{fontSize:"13px",color:"#666"}}>{p.category}</p>
<p className="p-price">₹{p.price} <s>₹{p.oldPrice}</s> <span style={{color:"green",fontSize:"13px"}}>{p.offerPercentage||50}% OFF</span></p>
{p.sizes&&p.sizes.length>0&&<p style={{fontSize:"12px"}}>Size: {p.sizes.join(", ")}</p>}
{p.stock!==undefined&&<p style={{fontSize:"12px"}}>Stock: {p.stock}</p>}
<button className="buy-btn" onClick={()=>{if(p.sizes&&p.sizes.length>0){window.location.href="/product/"+p.id;}else{addToCart(p,"");}}}>
<FaShoppingBag/> Add to Bag</button>
<Link to={`/product/${p.id}`}><button style={{width:"100%",marginTop:"8px",padding:"10px",background:"white",border:"1px solid black",borderRadius:"8px",cursor:"pointer"}}><FaEye/> View Details</button></Link>
</div>
))}
</div>
</div>
);
}
export default Shop;