import { useState } from "react";
function User(){
const saved=JSON.parse(localStorage.getItem("myAccount") || '{"name":"Vijay","email":"vijay@gmail.com","phone":"9825530920","address":"Rasipuram, Tamil Nadu"}');
const [user,setUser]=useState(saved);
const [edit,setEdit]=useState(false);
const [form,setForm]=useState(saved);
const handleSave=()=>{
localStorage.setItem("myAccount",JSON.stringify(form));
setUser(form);
setEdit(false);
alert("Account Updated ✅");
};
return(
<div className="page" style={{maxWidth:"600px", margin:"auto"}}>
<h1 style={{textAlign:"center"}}>My Account 👤</h1>
<div style={{background:"white", padding:"25px",
 borderRadius:"12px", border:"1px solid #ddd",
display:"flex", flexDirection:"column", gap:"12px", marginTop:"20px"}}>
{!edit ? (
<>
<p><b>Name:</b> {user.name}</p>
<p><b>Email:</b> {user.email}</p>
<p><b>Phone:</b> {user.phone}</p>
<p><b>Address:</b> {user.address}</p>
<button className="buy-btn" onClick={()=>{ setForm(user); setEdit(true); }}>✏️ Edit Details</button>
</>
) : (
<>
<label><b>Name</b></label>
<input value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} 
style={{padding:"12px",border:"1px solid #ccc",borderRadius:"8px"}} />
<label><b>Email</b></label>
<input value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}
 style={{padding:"12px",border:"1px solid #ccc",borderRadius:"8px"}} />
<label><b>Phone</b></label>
<input value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} 
style={{padding:"12px",border:"1px solid #ccc",borderRadius:"8px"}} />
<label><b>Address</b></label>
<input value={form.address} onChange={(e)=>setForm({...form, address:e.target.value})}
 style={{padding:"12px",border:"1px solid #ccc",borderRadius:"8px"}} />
<button className="buy-btn" onClick={handleSave}>💾 Save</button>
<button onClick={()=>setEdit(false)} style={{padding:"12px",background:"white",border:"1px solid black",borderRadius:"8px", cursor:"pointer"}}>Cancel</button>
</>
)}
</div>
</div>
);
}
export default User;