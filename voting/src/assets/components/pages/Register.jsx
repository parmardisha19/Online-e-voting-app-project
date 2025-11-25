import { useState } from "react";
const API = "http://127.0.0.1:5000/api";

export default function Register(){
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [msg,setMsg]=useState("");

  async function doRegister(){
    setMsg("");
    try{
      const res = await fetch(API + "/register", {
        method:"POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({name,email,password})
      });
      const j = await res.json();
      if(res.ok) { setMsg("Registered — now login."); }
      else setMsg(j.error || "Registration failed");
    }catch(e){ setMsg(e.message); }
  }

  return (
    <div style={{maxWidth:480, margin:"20px auto", padding:20, background:"#fff", borderRadius:8}}>
      <h2>Register</h2>
      <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} style={box}/>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={box}/>
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} style={box}/>
      <button onClick={doRegister} style={btn}>Register</button>
      <div style={{marginTop:8}}>{msg}</div>
    </div>
  );
}

const box = { width:"100%", padding:8, marginTop:8 };
const btn = { padding:10, marginTop:12, width:"100%", background:"#2563eb", color:"white", border:"none" };
