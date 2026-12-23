import { Link } from "react-router-dom";
import "./Categories.css";
const cats = [
{ name:"Watch", img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600" },
{ name:"Men's Shoe", img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
{ name:"Women's Shoes", img:"https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600" },
{ name:"Premium Sunglass", img:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600" },
{ name:"Women's Bag", img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600" },
{ name:"Wallet", img:"https://images.unsplash.com/photo-1627123424574-724758594e93?w=600" },
{ name:"Girls Dress", img:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600" },
{ name:"Makeup Products", img:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600" },
{ name:"Stationary Items", img:"https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=600" },
{ name:"Women Dress", img:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600" },
{ name:"Boys Dress", img:"https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600" },
{ name:"Kitchen Items", img:"https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600" },
{ name:"Toys", img:"https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=600" },
{ name:"Masala Items", img:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600" },
{ name:"Water Bottle", img:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600" },
{ name:"Jewellery", img:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600" },
];
function Categories(){ return (<div className="page"><h1 style={{textAlign:"center"}}>Shop by Category</h1>
<div className="cat-grid">{cats.map((c)=>(<Link key={c.name} to={`/shop?category=${encodeURIComponent(c.name)}`} className="cat-card"><img src={c.img} alt={c.name} /><h3>{c.name}</h3></Link>))}</div></div>); }
export default Categories;