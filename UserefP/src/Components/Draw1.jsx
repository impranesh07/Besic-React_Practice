import React, { useRef } from 'react'
import One from '../image/One.jpeg'
const Draw1 = () => {
    const first = useRef(null)

    const still=()=>{
        first.current.click();   
    }
  return (
    <div>
       <input type='file' ref={first} style={{display:"none"}} />
       <img src={One} style={{height:"45px",width:"45px"}}
       onClick={still}
       />
    </div>
  )
}

export default Draw1