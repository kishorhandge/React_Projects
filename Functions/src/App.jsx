import React from 'react'

const App = () => {

  let No = 0;

  function clickme() 
  {   
    
   
    No += 1;
    console.log("Jay Ganesh...");
  }

   
  return (
    <div className='parent'>

      <button className='btn' onMouseOver={clickme}>Click Me</button>
      
    </div>
  )
}

export default App
