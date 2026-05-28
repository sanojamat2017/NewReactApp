import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    
      <div style={{textAlign:'center',marginTop:'50px'}}>
      <h1>React Vite GitHub Pages Demo</h1>
      <p>My first deployed React app</p>
    </div>
    
  )
}

export default App
