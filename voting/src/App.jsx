import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from "./assets/components/Navbar";
import Home from "./assets/components/pages/Home";
import Login from "./assets/components/pages/Login";
import Register from "./assets/components/pages/Register";
import Results from "./assets/components/pages/Results";
import Vote from "./assets/components/pages/Vote";
import ProtectedRoute from "./assets/components/ProtectedRoute";
import Dashboard from "./assets/components/pages/Dashboard";

function App(){
  return (
    <BrowserRouter>
      <Navbar />
      <div style={{maxWidth:900, margin:"20px auto", padding:"0 12px"}}>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route element={<ProtectedRoute/>}>
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/vote/:id" element={<Vote/>}/>
            <Route path="/results/:id" element={<Results/>}/>
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
