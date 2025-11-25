import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const API = "http://127.0.0.1:5000/api";

export default function Dashboard(){
  const [list,setList]=useState([]);
  const [msg,setMsg]=useState("");

  async function load(){
    setMsg("");
    try{
      const res = await fetch(API + "/elections");
      const j = await res.json();
      if(res.ok) setList(j);
      else setMsg(JSON.stringify(j));
    }catch(e){ setMsg(e.message); }
  }

  useEffect(()=>{ load(); }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      {msg && <div>{msg}</div>}
      {list.length===0 && <div>No active elections</div>}
      {list.map(e => (
        <div key={e.id} style={{padding:12, background:"#fff", marginTop:8, borderRadius:6}}>
          <h3>{e.title}</h3>
          <div style={{color:"#666"}}>{e.description}</div>
          <div style={{marginTop:8}}>
            <Link to={`/vote/${e.id}`} style={linkBtn}>Vote</Link>
            <Link to={`/results/${e.id}`} style={{...linkBtn, marginLeft:8}}>Results</Link>
          </div>
        </div>
      ))}
    </div>
  );
}

const linkBtn = { padding:"8px 12px", background:"#2563eb", color:"white", textDecoration:"none", borderRadius:6 };
