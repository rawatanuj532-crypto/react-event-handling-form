import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  // const [Name, setName] = useState("Anuj Rawat")
  const [form, setForm] = useState({email:"", phone:""})
  
  const clickHandle = ()=>{
    alert("hey u clicked me ");
  }

  const handleChange =(e)=>{
  //  setName(e.target.value)
  setform({...form,[e.target.name]:e.target.value})
  }
  return (
    <>
      <div>
        <button onClick={clickHandle}>click me </button>
      </div>
    <div>
      <input type="text" name='email' value={form.email} onChange={handleChange}/>
      <input type="tel" name='phone' value={form.phone} onChange={handleChange}/>
    </div>
    </>

  )
}

export default App
