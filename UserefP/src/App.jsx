import React from 'react'
import { useRef } from 'react'
import Draw1 from './Components/Draw1'
const App = () => {
 const first = useRef(null)
  const change=()=>{
   first.current.focus();
   first.current.style.color="red";
  }
  return (
    <div>
      <div className="main">
        <h1>UserRef Hook Practice</h1>
      </div>
      <div className="box">
        <input type='text' ref={first} />
        <button onClick={change}>Click</button>
      </div>


      <div className="draw">
        <Draw1/>
      </div>
    </div>
  )
}

export default App
