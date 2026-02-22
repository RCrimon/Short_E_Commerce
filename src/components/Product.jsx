import React from 'react'
import { FaFilter } from "react-icons/fa";

const Product = () => {
  return (
    <div className=' w-full h-auto pt-10'>
      <div className='flex justify-between px-8  text-white'>
        <h1 className='text-2xl font-semibold'>Products</h1>
        <h2 className='flex items-center gap-1 cursor-pointer'> <FaFilter/>Filter</h2>
      </div>
      <div className='flex flex-wrap justify-between '>
         <div className="card mt-5 bg-white text-base-100 w-48 md:w-64 shadow-2xl">
          <figure>
            <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Card Title</h2>
            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            <div className="card-actions justify-center">
              <button className="btn btn-primary w-full">Buy Now</button>
            </div>
           </div>
        </div>
         <div className="card mt-5 bg-white text-base-100 w-48 md:w-64 shadow-2xl">
          <figure>
            <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Card Title</h2>
            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            <div className="card-actions justify-center">
              <button className="btn btn-primary w-full">Buy Now</button>
            </div>
           </div>
        </div>
         <div className="card mt-5 bg-white text-base-100 w-48 md:w-64 shadow-2xl">
          <figure>
            <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Card Title</h2>
            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            <div className="card-actions justify-center">
              <button className="btn btn-primary w-full">Buy Now</button>
            </div>
           </div>
        </div>
         <div className="card mt-5 bg-white text-base-100 w-48 md:w-64 shadow-2xl">
          <figure>
            <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Card Title</h2>
            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            <div className="card-actions justify-center">
              <button className="btn btn-primary w-full">Buy Now</button>
            </div>
           </div>
        </div>
         <div className="card mt-5 bg-white text-base-100 w-48 md:w-64 shadow-2xl">
          <figure>
            <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Card Title</h2>
            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            <div className="card-actions justify-center">
              <button className="btn btn-primary w-full">Buy Now</button>
            </div>
           </div>
        </div>
      </div>
    </div>
  )
}

export default Product
