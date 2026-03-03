import React, { useState } from 'react'
import { CgProfile } from "react-icons/cg";


import Login from './Login';
import { Link } from 'react-router-dom';
import Shoping from './Shoping';

const Navber = () => {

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
           <Shoping/>
        </div>
          <Link to='/profile'>
            <CgProfile className='text-2xl cursor-pointer'/>
          </Link>
      </div>
    </div>
   
    </>
  )
}

export default Navber
