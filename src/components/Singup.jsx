import React from 'react'
import { MdOutlineCancel } from "react-icons/md";
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios';
const Singup = () => {
  const navigate = useNavigate()
 const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

const onSubmit = async (data)=>{
  const userInfo = {
    fullname : data.fullname,
    email : data.email,
    password : data.password
  }
  try {
     const res = await axios.post('http://localhost:4002/user/singup',userInfo)
    if(res.data){
      toast.success('User Created Successfull')
    }
    navigate('/')
  } catch (error) {
    toast.error('Sorry Error')
  }
}

  return (
    <div className='h-screen flex justify-center items-center'>
      <form onSubmit={handleSubmit(onSubmit)} className='border-amber-50 border-2 p-5 flex flex-col gap-5 '>
        <div className='text-2xl flex flex-col'>
          <span>Full Name</span>
          <input type="text" className=' text-xl text-gray-500' placeholder='Enter Your FullName...'
          {...register('fullname',{required:true})}/>
          {errors.fullname && <span className='text-sm text-red-400'>Fullname Required</span>}
        </div>
         <div className='text-2xl flex flex-col'>
          <span>Email</span>
          <input type="email" className=' text-xl text-gray-500' placeholder='Enter Your Email...' 
          {...register('email',{required:true})}/>
          {errors.email && <span className='text-sm text-red-400'>Email Required</span>}
        </div>
         <div className='text-2xl flex flex-col'>
          <span>Password</span>
          <input type="password" className=' text-xl text-gray-500' placeholder='Enter Your Password...'
          {...register('password',{required:true})} />
          {errors.password && <span className='text-sm text-red-400'>Password Required</span>}
        </div>
        <div className='flex justify-between px-3 '>
          <button type='submit' className='bg-blue-700 text-xl px-2 py-1 rounded-sm cursor-pointer'>Sing in</button>
          <Link to={'/login'} className=' underline text-blue-700 text-xl px-2 py-1 rounded-sm cursor-pointer'>
          Log in</Link>
        </div>
      </form>
      <Link to={'/'} className=' text-3xl absolute top-10 right-10'>
      <MdOutlineCancel/>
      </Link>
    </div>
  )
}

export default Singup
