import React from 'react'

const Navbar = () => {
  return (
    <div className='navbar flex justify-between border border-gray-500'> 
      
      <div className='btn p-10 text-2xl'>
        <button className='bg-blue-300 border-1 h-13 w-35 rounded-2xl text-amber-50  font-extrabold'>
          O l X
        </button>
      </div>

      <div className='flex gap-20 mt-13 mr-25 h-8 ' >
        <span className='inline-block text-center px-4 py-1 border-1 border-gray-500 rounded-xl bg-blue-300 text-white font-bold '>Home</span>
        <span className='inline-block text-center px-4 py-1 border-1 border-gray-500 rounded-xl  bg-blue-300 text-white font-bold'>Contact</span>
        <span className='inline-block text-center px-4 py-1 border-1 border-gray-500 rounded-xl  bg-blue-300 text-white font-bold'>Login</span>
      </div>

      

    </div>
  )
}

export default Navbar
