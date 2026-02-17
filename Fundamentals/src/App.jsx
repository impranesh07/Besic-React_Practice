import React, { useState } from 'react'

const App = () => {
  const [first, setfirst] = useState('')

  const [second, setsecond] = useState([])

  function prevent(params) {
    params.preventDefault();
     console.log(first);
     setsecond([...second,first]);
  }
  return (
    <>
    <div className="main">
       <form onSubmit={prevent}>
        <input type='file' 
        onChange={(e)=>(
         setfirst( e.target.files[0])
        )}
        />
        <button>Submit</button>
      </form>
    </div>
      
      <div className="box">
        {second.map((elem,i)=>(
         <div className="box2" key={i}>
          {elem.type==='image/jpeg' ?(
        <img src={URL.createObjectURL(elem)} style={{height:"200px",width:"100px"}}/> 
          ):(
            <li>{elem.type}</li>
          )}

          
          
         </div>
         
         
        ))}
      </div>
    </>
  )
}

export default App