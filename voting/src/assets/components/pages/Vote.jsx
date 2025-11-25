import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
const API = "http://127.0.0.1:5000/api";

export default function Vote(){
  const { id } = useParams();
  const [election,setElection]=useState(null);
  const [choice,setChoice]=useState("");
  const [msg,setMsg]=useState("");

  async function load(){
    try{
      const res = await fetch(API + "/elections");
      const j = await res.json();
      if(res.ok){
        const found = j.find(x => String(x.id) === String(id));
        setElection(found || null);
      } else setMsg(JSON.stringify(j));
    }catch(e){ setMsg(e.message); }
  }

  useEffect(()=>{ load(); }, [id]);

  async function submitVote(){
    setMsg("");
    const token = localStorage.getItem("evote_token");
    if(!token){ setMsg("Login required"); return; }
    if(!choice){ setMsg("Choose an option"); return; }
    try{
      const res = await fetch(API + `/election/${id}/vote`, {
        method:"POST",
        headers: {
          "Content-Type":"application/json",
          "Authorization":"Bearer " + token
        },
        body: JSON.stringify({choice})
      });
      const j = await res.json();
      if(res.ok){ setMsg("Vote cast!"); }
      else setMsg(j.error || "Vote failed");
    }catch(e){ setMsg(e.message); }
  }

  if(!election) return <div>Loading election...</div>;

  return (
    <div style={{maxWidth:720}}>
      <h2>{election.title}</h2>
      <div style={{color:"#666"}}>{election.description}</div>
      <div style={{marginTop:12}}>
        {election.options.map(opt => (
          <div key={opt}>
            <label>
              <input type="radio" name="opt" value={opt} onChange={e => setChoice(e.target.value)} />
              <span style={{marginLeft:8}}>{opt}</span>
            </label>
          </div>
        ))}
      </div>
      <div style={{marginTop:12}}>
        <button onClick={submitVote} style={{padding:10, background:"green", color:"white", border:"none"}}>Submit Vote</button>
      </div>
      {msg && <div style={{marginTop:10}}>{msg}</div>}
    </div>
  );
}
