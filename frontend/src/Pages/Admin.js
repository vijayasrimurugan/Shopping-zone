import { useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import products from "../data";
function Admin() {
const navigate=useNavigate();
const [form,setForm]=useState({ name:"", category:"", price:"", discountPrice:"", offerPercentage:"", ratings:"", ratingUsers:"", image:"", description:"", stock:"" });
const [adminProducts,setAdminProducts]=useState(JSON.parse(localStorage.getItem("adminProducts") || "[]"));
const handleChange=(e) => { setForm({ ...form,
[e.target.name]:
 e.target.value }); 
};
const handleAdd = () => {
if (!form.name || !form.price) return alert("Name & Price kudunga");
const newP = { id: Date.now(), name: form.name, category: form.category || "Watch", price: Number(form.price), discountPrice: Number(form.discountPrice || form.price), offerPercentage: Number(form.offerPercentage || 50), ratings: Number(form.ratings || 4.5), ratingUsers: Number(form.ratingUsers || 100), img: form.image || "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500", desc: form.description || form.name, stock: Number(form.stock || 10), sizes: [], availableSizes: [] };
const updated = [...adminProducts, newP];
localStorage.setItem("adminProducts", JSON.stringify(updated));
setAdminProducts(updated);
alert("Product Added!");
};
const all = [...products, ...adminProducts];
return (
<div style={{ display:"flex", gap:"20px", padding:"20px", maxWidth:"1200px", margin:"auto", alignItems:"flex-start" }}>
<div style={{ flex:1 }}>
<h2>All Products ({all.length})</h2>
<div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:"15px", marginTop:"15px" }}>
{all.map((p)=>(
<div key={p.id} style={{ background:"white", border:"1px solid #ddd", borderRadius:"12px", padding:"10px", textAlign:"center" }}>
<Link to={`/product/${p.id}`}><img src={p.img} alt={p.name} style={{ width:"100%", height:"150px", objectFit:"cover", borderRadius:"8px" }} /></Link>
<p style={{ fontWeight:"bold", margin:"8px 0 4px" }}>{p.name}</p>
<p style={{ fontSize:"13px", color:"#666" }}>{p.category}</p>
<p>₹{p.price} <s>₹{p.oldPrice}</s></p>
<p style={{ fontSize:"12px" }}>Stock: {p.stock || 0} | ⭐ {p.ratings || 4.5} ({p.ratingUsers || 100})</p>
</div>
))}
</div>
</div>
<div style={{ width:"380px", background:"white", padding:"20px", borderRadius:"12px", border:"1px solid #ddd", position:"sticky", top:"90px", display:"flex", flexDirection:"column", gap:"14px", flexShrink:0 }}>
<h2 style={{ textAlign:"center" }}>Add Product - Admin</h2>
<TextField name="name" label="Product Name" value={form.name} onChange={handleChange} fullWidth />
<TextField name="category" label="Category" value={form.category} onChange={handleChange} fullWidth />
<TextField name="price" label="Price" type="number" value={form.price} onChange={handleChange} fullWidth />
<TextField name="discountPrice" label="Discount Price" type="number" value={form.discountPrice} onChange={handleChange} fullWidth />
<TextField name="offerPercentage" label="Offer Percentage" type="number" value={form.offerPercentage} onChange={handleChange} fullWidth />
<TextField name="ratings" label="Ratings" type="number" value={form.ratings} onChange={handleChange} fullWidth />
<TextField name="ratingUsers" label="Rating Users" type="number" value={form.ratingUsers} onChange={handleChange} fullWidth />
<TextField name="image" label="Image URL" value={form.image} onChange={handleChange} fullWidth />
<TextField name="description" label="Description" multiline rows={2} value={form.description} onChange={handleChange} fullWidth />
<TextField name="stock" label="Stock" type="number" value={form.stock} onChange={handleChange} fullWidth />
<Button variant="contained" onClick={handleAdd} style={{ background:"black", padding:"12px" }}>Add Product</Button>
<Button onClick={()=>navigate("/shop")} style={{ border:"1px solid black", color:"black" }}>Go To Shop</Button>
</div>
</div>
);
}
export default Admin;