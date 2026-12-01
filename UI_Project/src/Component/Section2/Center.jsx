import React from 'react'
import Card from './Card'
import CenterLeft from './CenterLeft'

const Center = () => {
  return (
    <div className='Center flex gap-4 h-115'>
       
        <CenterLeft />
        <div className='str flex gap-10 ml-40'>

          <Card index = {1} tagline = 'OLX helps people connect with nearby buyers and sellers, making it simple to exchange goods quickly and conveniently.'  colorbg = 'bg-violet-400 ' bgimage = "bg-[url('https://img.freepik.com/free-photo/old-beech-forest-autunm_181624-29633.jpg?semt=ais_hybrid&w=740&q=80')]"/>
          <Card index = {2} tagline = 'Users can list their products in minutes and find great deals on items they need at affordable prices.' colorbg = 'bg-green-400' bgimage = "bg-[url('https://img.freepik.com/premium-photo/colorful-nature-hd-8k-wallpaper-stock-photographic-image_915071-29857.jpg')]"/>
          <Card index = {3} tagline = 'It creates a trusted space where old items get a new purpose and people can earn money easily from home.' colorbg = 'bg-red-400' bgimage = "bg-[url('https://i.pinimg.com/736x/fb/4e/34/fb4e3441ba0840d8c9254a70d1a96024.jpg')]"/>

        </div>
        
      
    </div>
  )
}

export default Center
