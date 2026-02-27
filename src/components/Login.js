import { Link } from "react-router-dom";
import "./Login.css";
import { useState } from "react";

function Login({setUser}) {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const handleLogin=()=>{
    const users=JSON.parse(localStorage.getItem("users")) || [];

    const validUser=users.find(user=>user.email === email && user.password === password);
    if(!validUser){
      alert("Invalid Email or Password");
      return;
    }

    localStorage.setItem("loggedInUser",JSON.stringify(validUser));
    setUser(validUser);
    alert("Login Successfully");
  }
  return (
    <div className="login-page">
      <section className="login-box">
        <h3>Login</h3>

        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)}/>

        <Link to="/Home">
          <button onClick={handleLogin}>Login</button>
        </Link>

        <Link to="/Signup">Don't have an account?</Link>
      </section>
    </div>
  );
}

export default Login;
