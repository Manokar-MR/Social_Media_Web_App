// import { useNavigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Login.css";

export default function Login(){

 const navigate = useNavigate();

 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");

 const handleSubmit = (e)=>{
   e.preventDefault();

   if(email && password){
      navigate("/home");
   }else{
      alert("Enter Email and Password");
   }
 }

 return(

  <div className="login">

    <form onSubmit={handleSubmit}>

      <input
        type="email"
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button type="submit">Login</button>

    </form>

  </div>

 )
}