import React, { useState } from 'react'
import { Link } from 'react-router';

const LogOut = () => {

    const [username, setUsername] = useState('')
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

     async function handleLogOut(e) {

    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/register', {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username: username,
        email: email,
        password: password
      })

    })

    const data = await res.json()

    console.log(data.msg);

  }
  return (
    <div>
        <h1>Login Form</h1>
         <form action="" onSubmit={handleLogOut}>
            <input type="text" onChange={(e)=> setUsername(e.target.value)} placeholder='enter your name' /><br /><br />
        <input type="email" onChange={(e)=> setEmail(e.target.value)} placeholder='enter your email' /><br /><br />
        <input type="password" onChange={(e)=> setPassword(e.target.value)} placeholder='enter your password' /><br /><br />
        <button>Submit</button>
        <p>already have an accound <Link to='/login'>Login</Link> </p>
      </form>
    </div>
  )
}

export default LogOut