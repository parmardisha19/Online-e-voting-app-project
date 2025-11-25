import { Link } from "react-router-dom";

export default function Navbar(){
  const token = localStorage.getItem("evote_token");
  function logout(){
    localStorage.removeItem("evote_token");
    localStorage.removeItem("evote_name");
    window.location.href = "/login";
  }
  return (
    <nav style={{display:"flex", justifyContent:"space-between", alignItems:"center", padding:12, background:"#2563eb", color:"white"}}>
      <div><Link to="/" style={{color:"white", textDecoration:"none"}}>E-Vote</Link></div>
      <div>
        {token ? (
          <>
            <Link to="/dashboard" style={{color:"white", marginRight:12}}>Dashboard</Link>
            <button onClick={logout} style={{padding:6}}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{color:"white", marginRight:12}}>Login</Link>
            <Link to="/register" style={{color:"white"}}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
