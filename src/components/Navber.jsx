import React, { useState } from 'react'
import { FaShoppingCart } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { MdOutlineCancel } from "react-icons/md";


import Login from './Login';
import { Link } from 'react-router-dom';

const Navber = () => {
  const [showLogin,setShowLogin] = useState(false)
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm flex justify-between">
      <div className="flex justify-center">
        <a className="  text-xl">daisyUI</a>
      </div>
      <div className="w-56 md:w-3xl flex justify-center">
        <input type="text" placeholder="Search" className="input input-bordered w-full rounded-md" />
      </div>
      <div className="flex justify-between w-20">
        <div>
           <FaShoppingCart className='text-2xl cursor-pointer'/>
        </div>
          <Link to='/login'>
            Log in
          </Link>
      </div>
    </div>
   
   {/*showLogin && (
    <div className=' fixed inset-0 z-50 bg-gray-900 flex justify-center items-center '>
      
          <Login/>
      <span className='text-4xl absolute top-32 right-96'>
        <MdOutlineCancel onClick={()=>setShowLogin(false)} className='cursor-pointer'/>
        </span>
      
    </div>
   )*/}
    </>
  )
}

export default Navber
