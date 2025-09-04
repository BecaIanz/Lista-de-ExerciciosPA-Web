import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [timer, setTime] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('');
  const [isTimerActive, setIsTimerActive] = useState(false);

  useEffect(() => {
    let intervalId;
    if (isTimerActive && timer > 0) {
      setMessage('');
      intervalId = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timer === 0){
      setMessage('Contagem concluída!');
    }

    return () => clearInterval(intervalId);
  }, [isTimerActive, timer]);

  const startTimer = () => {
    setTime(Number(inputValue));
    setIsTimerActive(true);
  };

  return (
    <div className="all">
      <div className='header'>Temporizador Regressivo</div>
      {!isTimerActive ? (
        <>
          <div className='body'>
            <input
              className="input"
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              />
            <button className="button" onClick={startTimer}>
              Confirmar
            </button>
          </div>
        </>
      ) : (
        <>
          <div className='body'>
            <div className='countdown'>{timer} Segundos</div>
            <div className='completed'>{message}</div>
            <button className='button2' onClick={() => setIsTimerActive(false)}>Clique para iniciar uma nova contagem</button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
