import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [seconds, setSeconds] = useState(0)
  const [minutes, setMinutes] = useState(0)
  const [hours, setHours] = useState(0)

  useEffect(() => {
    const intervalId = setInterval(() => {
      AddSeconds();
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);
  function AddSeconds() {
    setSeconds(currentSeconds => {
      if (currentSeconds + 1 === 60) {
        setMinutes(currentMinutes => {
          if (currentMinutes + 1 === 60) {
            setHours(currentHours => currentHours + 1);
            return 0;
          }
          return currentMinutes + 1;
        });
        return 0;
      }
      return currentSeconds + 1;
    });
  }
  return (
    <>
     <div className='all'>
        <div className='title'>Relógio Digital</div>
        <div className='clock'>
          {hours.toString().padStart(2, '0')} : {minutes.toString().padStart(2, '0')} : {seconds.toString().padStart(2, '0')}
        </div>
     </div>
    </>
  )
}

export default App
