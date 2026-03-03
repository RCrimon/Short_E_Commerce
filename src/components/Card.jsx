import React from 'react'

const Card = ({item}) => {
  return (
    <>
          <div className="card mt-5 py-3 px-3 bg-white text-base-100 w-48 md:w-64 shadow-2xl">
          <figure>
            <img
            src={item.image}
            alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{item.title}</h2>
            <p>{item.description}</p>
            <div className="card-actions justify-between">
              <h1 className='font-semibold text-2xl'>{item.price} $</h1>
              <button className="btn btn-primary w-full">Buy Now</button>
            </div>
           </div>
        </div>
    </>
  )
}

export default Card
