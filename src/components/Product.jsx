import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { FaFilter } from "react-icons/fa";
import axios from 'axios'
import Card from './Card';


const Product = () => {
 const [products,setProducts] = useState([])
  useEffect(()=>{
   const getProducts = async ()=>{
    try {
      const res = await axios.get('http://localhost:4002/products')
      setProducts(res.data)
    } catch (error) {
      
    }
   }
   getProducts()
  },[]) 
  return (
    <div className=' w-full h-auto pt-10'>
      <div className='flex justify-between px-8  text-white'>
        <h1 className='text-2xl font-semibold'>Shop</h1>
        <h2 className='flex items-center gap-1 cursor-pointer'> <FaFilter/>Filter</h2>
      </div>
      <div className='flex flex-wrap justify-between '>
        {products.map((item)=>{
          return <Card item={item} key={item._id}/>
        })}
      </div>
    </div>
  )
}

export default Product
