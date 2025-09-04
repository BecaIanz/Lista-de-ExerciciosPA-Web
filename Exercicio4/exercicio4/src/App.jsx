import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    console.log(`o contador agora esta em ${count}`)
    document.title = `Contador : ${count}`
  },[count])

  return (
    <>
      <div className='all'>
        <div className='header'>Contador com Efeito</div>
        <div className='body'>
          <div className='counter'>
            <button className='button' onClick={() => setCount(count => count + 1)}>+</button>
            <div className='count'>{count}</div>
            <button className='button' onClick={() => setCount(count => count - 1)}>-</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App