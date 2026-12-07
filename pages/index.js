import Head from "next/head";
import { MENU } from "../lib/menu";
import { useState } from "react";

export default function Home() {
  const [cart, setCart] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);

  const add = (item) => setCart([...cart, item]);
  const total = cart.reduce((s, i) => s + i.price, 0);

  const order = async () => {
    if (!name || !phone || cart.length === 0) return alert("Fill name, phone and pick item");
    const res = await fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, items: cart, total }),
    });
    if (res.ok) { setDone(true); setCart([]); }
    else alert("Order failed, try again");
  };

  if (done) return <div style={{padding:20}}><h2>Order Received! ✅</h2><p>We go call you soon. Thank you!</p><button onClick={()=>setDone(false)}>Order Again</button></div>;

  return (
    <div style={{padding:20, maxWidth:700, margin:"auto", fontFamily:"sans-serif"}}>
    <Head>
<meta name="google-site-verification" content="JflirbJK3lR2WI4ja8Dz3tNMhwGMw2aqknainkcaL8k" />
</Head>
      <h1>📱💻 Phones & Laptops - Kumasi</h1>
      <p>Your plug for original phones and laptops in Kumasi. All tested, guaranteed, and at student-friendly prices. Order online, pick up fast or we deliver.</p>
      {MENU.map(item => (
        <div key={item.id} style={{border:"1px solid #ddd", padding:12, marginBottom:10, borderRadius:8}}>
          <b>{item.name}</b> - GH₵{item.price} <br/>
          <small>{item.category} • {item.condition} • {item.desc}</small><br/>
          <button onClick={()=>add(item)} style={{marginTop:8}}>Add to Cart</button>
        </div>
      ))}
      <h3>Cart: {cart.length} items - GH₵{total}</h3>
      <input placeholder="Your Name" value={name} onChange={e=>setName(e.target.value)} style={{display:"block", padding:10, marginBottom:8, width:"100%"}}/>
      <input placeholder="Phone / WhatsApp" value={phone} onChange={e=>setPhone(e.target.value)} style={{display:"block", padding:10, marginBottom:8, width:"100%"}}/>
      <button onClick={order} style={{padding:12, width:"100%", background:"black", color:"white"}}>Place Order - Pay on Pickup</button>
    </div>
  );
}5.53909, -0.20112
