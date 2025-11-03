import React, { useState, useEffect } from "react";
import "../../styles/index.css";

const SecondsCounter = () => {
  const [seconds, setSeconds] = useState(0);

  // Contador automático
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval); // Limpia el intervalo al desmontar
  }, []);

  // Handlers para los botones
  const handleAdd = () => setSeconds(prev => prev + 1);
  const handleSubtract = () => setSeconds(prev => Math.max(prev - 1, 0));
  const handleReset = () => setSeconds(0);

  // Formatea los segundos a 6 dígitos
  const paddedSeconds = String(seconds).padStart(6, "0").split("");

  return (
    <div className="app">
      <div className="counter">
        <div className="icon">🕒</div>
        {paddedSeconds.map((digit, index) => (
          <div key={index} className="digit">{digit}</div>
        ))}
      </div>
      <div className="buttons">
        <button onClick={handleAdd}>➕ Sumar</button>
        <button onClick={handleSubtract}>➖ Restar</button>
        <button onClick={handleReset}>🔁 Reset</button>
      </div>
    </div>
  );
};

export default SecondsCounter;