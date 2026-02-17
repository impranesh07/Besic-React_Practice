import React, { useState } from 'react'

const App = () => {
const [name, setname] = useState('')
const [file, setfile] = useState('')
const [gen, setgen] = useState('')
const [para, setvalue] = useState([])

  const all_value={
    name:name,
    file:file,
    gen:gen
  }


  function prevent(elem) {
    elem.preventDefault();
    console.log(all_value);
    setvalue([...para,all_value]);
  }


  return (
    <div>
      <div className="box">
        <form onSubmit={prevent}>
          Name:<input type='text' placeholder='Enter ur name' 
          value={name}
          onChange={(e)=>(
           setname(e.target.value)
          )}
          />
          Gender:
          Male:<input type='radio' name='role' value="male" 
          onChange={(elem)=>(
            setgen(elem.target.value)
          )}
          />
          Fe:<input type='radio' name='role' value="fe" 
          onChange={(elem)=>(
            setgen(elem.target.value)
          )}
          />
          
          Upload image:- <input type='file' 
          onChange={(fi)=>(
           setfile(fi.target.files[0])
          )}
          />
          <button>Submit</button>
        </form>
      </div>
      <div className="print">
         {para.map((elem,i)=>(
           <div className="box" key={i}>
             <h3>{elem.name}</h3>
             <h6>{elem.age}</h6>
             <img src={URL.createObjectURL(elem.file)} style={{height:"30px" , width:"30px"}} />
           </div>
         ))}         
      </div>
    </div>
  )
}

export default App
