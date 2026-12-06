import React, { useState } from 'react'

const App = () => {

  // part 1 - const [num, SetNum] = useState(10);

  // part 2
  const [num, SetNum] = useState({user : 'aryan', age : 22});


  // part 1
  // function changeNum()
  // {
  //     SetNum(num+1);
  // }


  function changeNum()
  {
     const newNum = {...num};

     newNum.user = 'kishor';
     newNum.age = 21;
     SetNum(newNum);
  }
  return (
    <div>
      
      <h1>{num.user} , {num.age}</h1>
      <button onClick={changeNum}>click</button>
    </div>
  )
}

export default App
