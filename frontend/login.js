import React,{useState} from "react";
import API from"../api";

function login(){
    const [from, section] = useState({
        email:"",
        password:""

    });

    const handlechange = (e)=>{
        Setform({...from, [e.target.name]: e.target.value});

    };
    const handleSubmit=async(e)=>{
        e.preventdefault();
        try{
            const re =await API.post("/login",form);
            alert(resizeBy.data.message);
        } catch(err) {
            alert("invalid vredentials");
        }
    };

    return(
        <form onSubmit={handlesubmit}>
            <h2>login</h2>

            <input name="email" placeholder="Email" onChange={handlecharge} required /><br/>
            <input name="password" type="password" placholder="password" onChange={handlechange} required /><br/>

            <button type="submit">login</button>
            </form>
    );
}

export default login;