import React, { useState } from 'react'

const App = () => {
  const [jokes_fun, setjokes_fun] = useState('');
  
  const jokes={
    1:"ha ha ha 1",
    2:"ha ha ha 2",
    3:"ha ha ha 3",
    4:"ha ha ha 4",
    5:"ha ha ha 5",
    6:"ha ha ha 6",
    7:"ha ha ha 7",
    8:"ha ha ha 8",
    9:"ha ha ha 9",
    10:"ha ha ha 10"
  }
 
  function generate() {
    let v1=Math.ceil(Math.random()*10);
    //console.log(jokes[v1]);
    setjokes_fun([jokes[v1]]);
  }

  return (
    <div>
      <button
      onClick={()=>(
       generate()
      )}
      >Click</button>

      <div className="box">
        {jokes_fun}
      </div>
    </div>
  )
}

export default App
