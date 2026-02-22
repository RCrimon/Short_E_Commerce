import React from 'react'
import { Link } from 'react-router-dom'
import { MdOutlineCancel } from "react-icons/md";


const Singup = () => {
  return (
  <div className='h-screen flex justify-center items-center flex-col gap-2'>
      <div className='text-2xl'>
        <span>Full Name</span>
        <br />
        <input type="text" placeholder="Full Name..." className="input input-lg outline-0 mt-2" />
        <span>Email</span>
        <br />
        <input type="email" placeholder="Email..." className="input input-lg outline-0 mt-2" />
        <span>password</span>
          <br />
        <input type="password" placeholder="password..." className="input input-lg outline-0 mt-2" /> 
      </div>
      <div className='flex justify-around w-sm'>
        <button className="flex px-5 py-1 bg-gray-700 text-xl mt-2 cursor-pointer rounded-md">Sing up</button>
          <Link to='/login' className="flex px-5 py-1 text-blue-600 text-xl mt-2 cursor-pointer rounded-md">Log in</Link>
      </div>
      <Link to='/' className='text-4xl absolute top-32 right-96'>
              <MdOutlineCancel className='cursor-pointer'/>
        </Link>
    </div>
  )
}

export default Singup
