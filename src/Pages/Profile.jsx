import React from 'react'

const Profile = () => {
  const token = localStorage.getItem("token");

async function verify() {
    const response = await fetch('http://localhost:5000/api/profile',{
    method : "GET",
    headers : {
        "authorization" : `Bearer ${token}`
    }
})

let data = await response.json();
console.log(data);

}

verify()

    return (
    <div>
This is your profile page
    </div>
  )
}

export default Profile