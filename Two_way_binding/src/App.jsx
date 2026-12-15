import React from 'react'
import { useState } from 'react';

const App = () => {

  const [Title, SetTitle] =  useState('');

  const submithandler = (e) =>
  { 
    e.preventDefault();
    console.log("Form Submitted",Title);

    SetTitle('')

  }
  return (

    <div>
      
      <form onSubmit={(e) =>
      {
        submithandler(e)
      }}>
        <input type="text" placeholder='Enter the Name'
        value = {Title}
        onChange={(e)=>
        {
          SetTitle(e.target.value);
        }
        }
        />
        <button>Submit</button>
        
      </form>

    </div>
  )
}

export default App
