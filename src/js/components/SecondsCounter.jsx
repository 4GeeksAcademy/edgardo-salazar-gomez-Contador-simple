import React, { useState, useEffect } from "react";
import "../../styles/index.css";

const SecondsCounter = () => {
  const [seconds, setSeconds] = useState(0);

  // Contador automático
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval); 
  }, []);

  // Handlers para los botones
  const handleAdd = () => setSeconds(prev => prev + 1);
  const handleSubtract = () => setSeconds(prev => Math.max(prev - 1, 0));
  const handleReset = () => setSeconds(0);

  // Formatea los segundos a 6 dígitos
  const paddedSeconds = String(seconds).padStart(6, "0").split("");

  return (
        <div className="app container text-center mt-4">
      
      <div className="alert alert-dark d-inline-block py-4 px-5" role="alert">
        <div className="counter d-flex justify-content-center align-items-center">
          <h1 className="text-center mt-2">Contador simple!</h1>
          <div className="icon me-3">🕒</div>
          {paddedSeconds.map((digit, index) => (
            <div key={index} className="digit bg-black text-white mx-1 px-3 py-2 rounded">
              {digit}
            </div>
          ))}
        </div>
      </div>

    
      <div className="buttons mt-4">
        <button className="btn btn-success mx-2" onClick={handleAdd}>➕ Sumar</button>
        <button className="btn btn-danger mx-2" onClick={handleSubtract}>➖ Restar</button>
        <button className="btn btn-warning mx-2" onClick={handleReset}>🔁 Reset</button>
      </div>
    </div>
    
  );
};

export default SecondsCounter;