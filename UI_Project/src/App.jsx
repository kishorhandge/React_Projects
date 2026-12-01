import React from 'react'
import Center from './Component/Section2/Center'
import Navbar from './Component/Section1/Navbar'
import BottomX from './Component/Section3/BottomX'
import CenterLeft from './Component/Section2/CenterLeft'

const App = () => {
  return (
    <div className= 'bg-white h-screen w-full border-2 '> 
        
        <Navbar/>
        <Center/>
        
        <BottomX/>
    </div>
  )
}

export default App
