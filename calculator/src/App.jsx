import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [isDark , setIsDark] = useState(false)
   
  useEffect(() => {
    if (isDark) {
      document.body.style.backgroundColor = "black";
      document.body.style.color = "white";
     
    } else {
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    
    }
  }, [isDark]);

  
    return(
      <div className='container'>
        <h1 className={isDark ? 'lit' : 'dit'}>Hello Which Theme You Like the most </h1>
        <button className={isDark ? 'ltb' : 'btb'} onClick={() => setIsDark(!isDark)} >{isDark ? 'LightMode' : 'DarkMode'}</button>
      </div>
    )
  
}

export default App
