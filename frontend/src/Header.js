import'./Header.css'
import{useState}from 'react'
import{Link,useNavigate}from 'react-router-dom'
import{FiSearch,FiUser,FiHeart,FiShoppingBag} from "react-icons/fi"
import{useCart} from "./context/CartContext"
import{useWishlist} from "./context/WishlistContext"
const Header=()=>{
const{cart}=useCart();
const{wish}=useWishlist();
const navigate=useNavigate();
const [showSearch,setShowSearch]=useState(false);
const [searchText, setSearchText]=useState("");
const doSearch=(e)=>{
if(e.key==="Enter"|| e.type==="click"){
if(!searchText.trim()) return alert("Search the products");
navigate(`/shop?search=${encodeURIComponent(searchText)}`);
setShowSearch(false);}};
return (
<>
<div className='scroll-container'>
<marquee>Free shipping. Easy Exchange Available. 200/- Advance Required For Confirmation</marquee>
</div>
<div className='header-container'>
<div className='logo'>
<Link to="/"><img height="70px" src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg" alt="Shopping Zone"/></Link>
</div>
<div>
<div className='menu'>
<Link to="/">HOME</Link>
<Link to="/shop">SHOP</Link>
<Link to="/category">CATEGORY</Link>
</div>
</div>
<div className='icons'>
{showSearch ? (
<div style={{display:"flex", alignItems:"center", background:"white", borderRadius:"20px", padding:"4px 10px"}}>
<input autoFocus value={searchText} onChange={(e)=>setSearchText(e.target.value)}
 onKeyDown={doSearch} placeholder="Search Nike, Watch..." style={{border:"none", outline:"none", padding:"6px", color:"black", width:"160px"}} />
<FiSearch color="black" size={20} onClick={doSearch} style={{cursor:"pointer"}} />
<span onClick={()=>setShowSearch(false)} style={{color:"black", marginLeft:"8px"}}>✕</span>
</div>
) : (
<span onClick={()=>setShowSearch(true)}><FiSearch size={22}/><span>Search</span></span>
)}
<span onClick={()=>navigate("/user")}>
<FiUser size={22}/><span>User</span></span>
<span onClick={()=>navigate("/wishlist")}>
<FiHeart size={22}/>
<span>Heart</span>{wish.length>0&&<b className="icon-count">{wish.length}</b>}</span>
<span onClick={()=>navigate("/cart")}>
<FiShoppingBag size={22}/>
<span>Bag</span>{cart.length>0&&<b className="icon-count">{cart.length}</b>}</span>
<Link style={{color:"white",textDecoration:"none",fontSize:"22px",fontWeight:900}} to='/addpro'>+</Link>
</div>
</div>
</>
)
}
export default Header