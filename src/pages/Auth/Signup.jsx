import React, { useContext, useState } from 'react'
import signupFrame from '../../assets/Images/signupFrame.png'
import Input from '../../components/Input'
import {validateEmail} from '../../utils/helper'
import { userContext } from '../../context/UserContext'


const Signup = () => {
    const {updateUser} = useContext(userContext)
    const [name , setName] = useState("");
    const [companyname , setCompanyname]= useState("");
    const [email, setEmail]= useState("");
    const [password, setPassword]= useState("");
    const [confirmPassword , setConfirmPassword]= useState("");
    const [errors, setErrors]= useState({});

    

    const handleSignup = async (e)=>{
        e.preventDefault();
        let tempErrors = {};

    if (!name.trim()) tempErrors.name = "Name is required";
    if (!companyname.trim()) tempErrors.companyname = "Company Name is required";
    if (!email.trim()) tempErrors.email = "Email is required";
    else if (!validateEmail(email)) tempErrors.email = "Invalid Email format";
    if (!password) tempErrors.password = "Password is required";
    if (!confirmPassword) tempErrors.confirmPassword = "Confirm Password is required";
    else if (password && confirmPassword && password !== confirmPassword)
      tempErrors.confirmPassword = "Passwords do not match";

    setErrors(tempErrors);

    if (Object.keys(tempErrors).length === 0) {
      // No errors → call API or signup logic here
      console.log("Form Submitted", { name, companyname, email, password });
    }


        // Signup API Call Here

    };


  return (
    <div className='min-h-screen w-full flex  flex-col-reverse md:flex-row'>
        {/* Right Side */}
        <div className='w-full md:w-1/2 flex justify-center items-center px-6 py-10'>
            <div className="w-full max-w-md">
                <h1 className="text-3xl font-bold mb-2 text-center">Sign Up</h1>
                <p className="text-sm text-gray-500 mb-6 text-center">Enter Your Detail to Sign Up</p>
            
                <form onSubmit={handleSignup} className='space-y-4'> 
                <div>
                    <Input 
                    value={name}
                    onChange={(e)=>{setName(e.target.value)}}
                    label="write here"
                    placeholder="Enter Your Name"
                    type="text"
                    />
                    {errors.name && <p className='text-red-500 text-sm mt-1'>{errors.name}</p>}
                </div>
                <div>
                    <Input 
                    value={companyname}
                    onChange={(e)=>{setCompanyname(e.target.value)}}
                    label="Company Name"
                    placeholder="Enter Your Company Name"
                    type="text"
                    />
                    {errors.companyname && <p className='text-red-500 text-sm mt-1'>{errors.companyname}</p>}
                </div>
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
                <div>
                    <Input 
                    value={confirmPassword}
                    onChange={(e)=>{setConfirmPassword(e.target.value)}}
                    label="Confirm Password"
                    placeholder="Enter Confirm Password"
                    type="password"
                    />
                    {errors.confirmPassword && <p className='text-red-500 text-sm mt-1'>{errors.confirmPassword}</p>}
                </div>
                    <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition" type='submit'>Signup</button>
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

export default Signup