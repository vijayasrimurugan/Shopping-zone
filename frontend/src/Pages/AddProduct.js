import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import products from "../data";
import "./AddProduct.css";
function AddProduct() {
const [product, setProduct] = useState({
name:sessionStorage.getItem("name") || "",
category:sessionStorage.getItem("category") || "",
price:sessionStorage.getItem("price") || "",
discountPrice:sessionStorage.getItem("discountPrice") || "",
offerPercentage: sessionStorage.getItem("offerPercentage") || "",
ratings: sessionStorage.getItem("ratings") || "",
ratingUsers: sessionStorage.getItem("ratingUsers") || "",
image: sessionStorage.getItem("image") || "",
description: sessionStorage.getItem("description") || "",
stock: sessionStorage.getItem("stock") || "",
});
const navigate = useNavigate();
const handleChange=(e) => {
const { name, value }=e.target;
setProduct({ ...product,[name]:value });
sessionStorage.setItem(name,value);
};
const handleSubmit=(e) => {
e.preventDefault();
if(!product.name||!product.price)return alert("Name & Price");
products.push({
id:products.length+1,
name:product.name,
category:product.category,
price:Number(product.price),
img:product.image||"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500",
desc:product.description,
});
alert("Product Added!");
sessionStorage.clear(); 
navigate("/shop");
};
return (
<form onSubmit={handleSubmit} className="add-form">
<h2>Add New Product</h2>
<TextField name="name" label="Product Name" value={product.name} onChange={handleChange} fullWidth />
<TextField name="category" label="Category" value={product.category} onChange={handleChange} fullWidth />
<TextField name="price" label="Price" type="number" value={product.price} onChange={handleChange} fullWidth />
<TextField name="discountPrice" label="Discount Price" type="number" value={product.discountPrice} onChange={handleChange} fullWidth />
<TextField name="offerPercentage" label="Offer Percentage" type="number" value={product.offerPercentage} onChange={handleChange} fullWidth />
<div className="row">
<TextField name="ratings" label="Ratings" type="number" value={product.ratings} onChange={handleChange} fullWidth />
<TextField name="ratingUsers" label="Rating Users" type="number" value={product.ratingUsers} onChange={handleChange} fullWidth />
</div>
<TextField name="image" label="Image URL" value={product.image} onChange={handleChange} fullWidth />
<TextField name="description" label="Description" multiline rows={3} value={product.description} onChange={handleChange} fullWidth />
<TextField name="stock" label="Stock" type="number" value={product.stock} onChange={handleChange} fullWidth />
<Button type="submit" variant="contained" className="add-btn">
 Add Product
</Button>
</form>
);
}
export default AddProduct;