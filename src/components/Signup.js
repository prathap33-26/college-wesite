import { Link } from "react-router-dom";
import { useState } from "react";
import "./Signup.css";

function Signup() {
  const[name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");

  const handleSignup=()=>{
    const users=JSON.parse(localStorage.getItem("users")) || [];

    const userExist=users.find(user=>user.email===email);
    if(userExist){
      alert("Already user Exist");
      return;
    }

    const newUser={name,email,password};
    users.push(newUser);

    localStorage.setItem("users",JSON.stringify(users));
    alert("Signup successfully");

    setName("");
    setEmail("");
    setPassword("");
  }
  return (
    <div className="signup-page">
      <section className="signup-box">
        <h3>Signup</h3>

        <input type="text" placeholder="Enter the Name" value={name} onChange={e=>setName(e.target.value)} />
        <input type="email" placeholder="Enter the Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="Enter the Password" value={password} onChange={e=>setPassword(e.target.value)}/>

        <Link to="/Login">
          <button onClick={handleSignup}>Signup</button>
        </Link>

        <Link to="/Login" className="login-link">
          Already have an account?
        </Link>
      </section>
    </div>
  );
}

export default Signup;
