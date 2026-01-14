import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (

   
      <div className='box'>
      
    <h1>SIMPLE COUNTER</h1>
    <div className='btn'>
      <button className="minus" onClick={() => setCount((count) => count - 1)}> - </button>
      <span className='counter'>{count}</span>
        <button  className="plus" onClick={() => setCount((count) => count + 1)}>
          + 
        </button>
       
       </div>
      </div>
    
  )
}

export default App
