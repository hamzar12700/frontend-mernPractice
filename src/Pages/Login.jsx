import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate()

  async function handleSignup(e) {

    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/login', {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email,
        password: password
      })

    })

    const data = await res.json()

     if (!res.ok) {
      alert(data.msg || "Login failed");
      return;   // yahin ruk jao
    }

    // ✔ Successful login
    localStorage.setItem('token', data.jwtToken);
    navigate('/profile');

  }
  return (
    <div>
        <h1>Registration Form</h1>

         <form action="" onSubmit={handleSignup}>
        <input type="email" onChange={(e)=> setEmail(e.target.value)} placeholder='enter your email' /><br /><br />
        <input type="password" onChange={(e)=> setPassword(e.target.value)} placeholder='enter your password' /><br /><br />
       <button>submit</button>
        <p>don't have an account <Link to='/logout'>Logout</Link> </p>
      </form>
    </div>
  )
}

export default Login