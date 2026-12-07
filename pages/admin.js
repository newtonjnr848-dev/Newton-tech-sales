import { useState } from "react";
export default function Admin(){
  const [key,setKey]=useState(""); const [orders,setOrders]=useState([]); const [logged,setLogged]=useState(false);
  const load=async()=>{
    const res=await fetch("/api/orders?key="+key);
    if(res.ok){ setOrders(await res.json()); setLogged(true);} else alert("Wrong ADMIN_KEY");
  };
  if(!logged) return <div style={{padding:20}}><h2>Admin Login</h2><input placeholder="ADMIN_KEY" value={key} onChange={e=>setKey(e.target.value)} style={{padding:10,width:"100%"}}/><button onClick={load} style={{marginTop:10,padding:10}}>Login</button></div>;
  return <div style={{padding:20}}><h2>Live Orders - {orders.length}</h2><button onClick={load}>Refresh</button>{orders.map((o,i)=>(<div key={i} style={{border:"1px solid #ddd",padding:12,marginTop:10}}><b>{o.name} - {o.phone}</b><br/>Total: GH₵{o.total}<br/><small>{o.items?.map(x=>x.name).join(", ")}</small><br/><small>{o.created_at}</small></div>))}</div>;
}
