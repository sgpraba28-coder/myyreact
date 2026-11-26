import React, { useState  } from 'react';
import { useNavigate } from 'react-router-dom';
import "./Login.css";

let data = { "username": "praba", "pswd": "2811" }


const Login = () => {

    const [userData, setUserData] = useState({ username: "", pswd: "", email: "" });
    const [message, setMessage] = useState("")
    const navigate = useNavigate();
    
    const authentication = (data , currentData)=>{
         console.log(data , currentData)
         if(data.username == currentData.username && data.pswd == currentData.pswd){
              return true
         }
         else {
            return false
         }
    }

    const onSubmitHandler = (event) => {
        event.preventDefault();
        if (userData.username === "" || userData.pswd === "") {
            setMessage("Please must Fill the Data")
        } else {
            let result = authentication(data , userData);
            if(result){
                // window.location.href = "/home";
                navigate("/home");
            }else{
               setMessage("Invalid Details"); 
            }
        }

    }
    const onChange_ = (event) => {
        setUserData((prev) => {
            return { ...prev, [event.target.name]: event.target.value }
        })
    }

    return (
        <>
            <div id="Form">
                <h1 className='bg-info p-3'>Registration Form</h1>
                <form action="" onSubmit={onSubmitHandler} >
                    <div className="mb-3 mt-3">
                        <label htmlFor="email" className="form-label">Username:</label>
                        <input
                            type="text"
                            className="form-control"
                            id="username"
                            placeholder="Enter Username"
                            name="username"
                            value={userData.username}
                            onChange={onChange_}

                        />
                    </div>
                    <div className="mb-3 mt-3">
                        <label htmlFor="email" className="form-label">Email:</label>
                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            placeholder="Enter email"
                            name="email"
                            value={userData.email}
                            onChange={onChange_}

                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="pwd" className="form-label">Password:</label>
                        <input
                            type="password"
                            className="form-control"
                            id="pwd"
                            placeholder="Enter password"
                            name="pswd"
                            value={userData.pswd}
                            onChange={onChange_}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">Submit</button>
                    {message && <div className="alert alert-danger alert-dismissible">
                        <button 
                            type="button" 
                            className="btn-close" 
                            onClick={() => setMessage("")}
                            ></button>
                        <strong>Error !</strong> {message}
                    </div>}
                </form>
            </div>
        </>
    )
}

export default Login;