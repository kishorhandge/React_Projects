import React from 'react'

const Card = (props) => {
  return (
    <div className = {` w-56 h-95 border-2 rounded-2xl mt-10 ${props.colorbg} font-bold flex flex-col justify-between p-3 ${props.bgimage}`}>
      
      <div>
        <button className='border-2 w-7 rounded-2xl mb-2 bg-blue-100'>
          {props.index}
        </button>

        <p className='text-white'>
          {props.tagline}
        </p>

      </div>

      <button className='w-28 h-10 border-2 rounded-2xl bg-white text-black-400  mx-auto'>
        Check Now
      </button>

    </div>
  )
}

export default Card