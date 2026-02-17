import React from 'react'
import { useState } from 'react';

const App = () => {
 const [pass, setpass] = useState('')   
 const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return (
    <div>
      <div className="man">
         <form>
            <input type='text' placeholder='enter pass' 
           value={pass}
           onChange={(e)=>(
            setpass(e.target.value)
            )}
            />
            {pass.length>0 && (
                passwordRegex.test(pass)?"Strong":"please check your pass"
            )}
         </form>
        </div>
    </div>
  )
}

export default App