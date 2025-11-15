import React, { useState } from 'react';
import Input from '../../components/Input';
import signupFrame from '../../assets/Images/signupFrame.png';
import { validateEmail } from '../../utils/helper';

const Login = () => {

      const [email, setEmail]= useState("");
      const [password, setPassword]= useState("");
      const [errors, setErrors]= useState({});
      

      const handleLogin = async (e)=>{
              e.preventDefault();
              let tempErrors = {};
      
          if (!email.trim()) tempErrors.email = "Email is required";
          else if (!validateEmail(email)) tempErrors.email = "Invalid Email format";
          if (!password) tempErrors.password = "Password is required";
      
          setErrors(tempErrors);
      
          if (Object.keys(tempErrors).length === 0) {
            // No errors → call API or signup logic here
            console.log("Login Successfully", { email, password });
          }

        }

  return (
   <div className='min-h-screen w-full flex  flex-col-reverse md:flex-row'>
        {/* Right Side */}
        <div className='w-full md:w-1/2 flex justify-center items-center px-6 py-10'>
            <div className="w-full max-w-md">
                <h1 className="text-3xl font-bold mb-2 text-center">Login</h1>
                <p className="text-sm text-gray-500 mb-6 text-center">Enter Your Email & Password to Login</p>
            
                <form onSubmit={handleLogin} className='space-y-4'> 
                
                <div>
                    <Input 
                    value={email}
                    onChange={(e)=>{setEmail(e.target.value)}}
                    label="Email"
                    placeholder="write here"
                    type="email"
                    />
                    {errors.email && <p className='text-red-500 text-sm mt-1'>{errors.email}</p>}
                </div>
                <div>
                    <Input 
                    value={password}
                    onChange={(e)=>{setPassword(e.target.value)}}
                    label="Password"
                    placeholder="Enter Password"
                    type="password"
                    />
                    {errors.password && <p className='text-red-500 text-sm mt-1'>{errors.password}</p>}
                </div>
               
                   <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition" type='submit'>Login</button>
                </form>
            </div>

        </div>
        {/* Left Side */}
        <div className="w-full md:w-1/2 flex justify-center items-center bg-blue-100">
            <img src={signupFrame} alt="picture" 
            className='w-full h-full object-cover'
            />
        </div>

    </div>
  )
}

export default Login