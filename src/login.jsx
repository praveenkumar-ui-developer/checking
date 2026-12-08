import { useState } from 'react'
import axios from 'axios'
function login(){
    const[email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [name,setName]=useState('')

    const handlelogin=async (e)=>{
        e.preventDefault()
        try{
    const result=await axios.post('http://localhost:5000/login',
    {
        email,password  
    })
    if(result.data.status==200){
        localStorage.setItem('token',result.data.token)
    alert('Login successful')
    console.log(result.data)
        }
    }
catch (error){
    console.log(error)
    alert('login failed')
}
}

return (
    <div>

    </div>
)


}







