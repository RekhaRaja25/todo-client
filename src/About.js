import React, {useState} from 'react'
import './css/About.css'

const About = () => {
  const[count,setCount]= useState(0)
  function increment(){
    setCount(count+1);
  }
  
  return (
    <div className='about'>
      
        <div>Life is unexpected</div>
        <div>dont trust blindly</div>
        <div className='about'>
          <h1>{count}</h1>
          <button onClick={increment}>count</button>

          
        </div>
    </div>
  )
}

export default About