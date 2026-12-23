import {useRef,useState,useEffect} from "react";
import {Link} from "react-router-dom";
import {FaClock,FaShoePrints,FaGem,FaTshirt,FaWallet,FaGlasses,FaBaby,FaShoppingBag} from "react-icons/fa";
import products from "../data";
import "./Home.css";
function Home(){
const scrollRef=useRef(null);
const [slide,setSlide]=useState(0);
const banners=[
{title:"Kitchen favorites",sub:"under ₹500",img:"https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200",cat:"Kitchen Items"},
{title:"Fashion Deals",sub:"under ₹999",img:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1200",cat:"Women Dress"},
{title:"Toys & Fun",sub:"under ₹499",img:"https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=1200",cat:"Toys"},
];
useEffect(()=>{const t=setInterval(()=>setSlide((s)=>(s+1)%banners.length),3500);return()=>clearInterval(t);},[]);
const adminProducts=JSON.parse(localStorage.getItem("adminProducts")||"[]");
const all=[...products,...adminProducts];
const trending=[
{name:"Wallet",img:"https://images.unsplash.com/photo-1627123424574-724758594e93?w=600"},
{name:"Women's Shoes",img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"},
{name:"Men's Shoe",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"},
{name:"Premium Sunglass",img:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600"},
{name:"Girls Dress",img:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600"},
{name:"Boys Dress",img:"https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600"},
{name:"Jewellery",img:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600"},
{name:"Watch",img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"},
];
const scroll=(dir)=>{scrollRef.current.scrollBy({left:dir==="left"?-300:300,behavior:"smooth"});};
return(
<div className="home-page">
<div className="banner">
<img src={banners[slide].img} alt="banner"/>
<button className="arrow left" onClick={()=>setSlide((slide-1+banners.length)%banners.length)}>‹</button>
<button className="arrow right" onClick={()=>setSlide((slide+1)%banners.length)}>›</button>
<div className="banner-text">
<h1>{banners[slide].title}</h1>
<p>{banners[slide].sub}</p>
<Link to={`/shop?category=${encodeURIComponent(banners[slide].cat)}`}><button>Shop Now</button></Link>
</div></div>
<h1 className="trending-title">Trending Category</h1>
<div className="trending-wrap">
<button className="t-arrow" onClick={()=>scroll("left")}>‹</button>
<div className="trending-scroll" ref={scrollRef}>
{trending.map((c)=>(
<Link key={c.name} to={`/shop?category=${encodeURIComponent(c.name)}`} className="trend-card">
<div style={{fontSize:"30px",color:"#ff9900"}}>{c.icon}</div>
<img src={c.img} alt={c.name} onError={(e)=>{e.target.src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600";}}/>
<b>{c.name}</b>
</Link>
))}
</div><button className="t-arrow" onClick={()=>scroll("right")}>›</button></div>
<h2 style={{padding:"0 20px",marginTop:"20px"}}>Best Sellers</h2>
<div className="scroll-row">
{all.slice(0,16).map((p)=>(
<Link key={p.id} to={`/product/${p.id}`} className="scroll-card">
<img src={p.img} alt={p.name}/>
<p>{p.name}</p>
<b>₹{p.price}</b> <s>₹{p.oldPrice}</s>
</Link>
))}</div>
</div>
);
}
export default Home;