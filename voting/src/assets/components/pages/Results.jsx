import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
const API = "http://127.0.0.1:5000/api";

export default function Results(){
  const { id } = useParams();
  const [data,setData]=useState(null);
  const [msg,setMsg]=useState("");

  async function load(){
    try{
      const res = await fetch(API + `/results/${id}`);
      const j = await res.json();
      if(res.ok) setData(j);
      else setMsg(JSON.stringify(j));
    }catch(e){ setMsg(e.message); }
  }

  useEffect(()=>{ load(); }, [id]);

  if(msg) return <div>{msg}</div>;
  if(!data) return <div>Loading results...</div>;

  return (
    <div style={{maxWidth:720}}>
      <h2>{data.election.title}</h2>
      <div>Total votes: {data.total_votes}</div>
      <ul>
        {data.results.map(r => <li key={r.option}>{r.option}: {r.votes}</li>)}
      </ul>
    </div>
  );
}
