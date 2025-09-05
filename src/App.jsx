import React, { useEffect, useState } from "react";
import './App.css';


const ProgressBar=({value})=>{
  return(
    <div className="progress">
      <div className="progress-bar" style={{width:`${value}%`}}>
        {Math.round(value)}%
      </div>
    </div>
  )
}

const App = () => {
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const intervel = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(intervel);
          setSuccess(true);
          return 100;
        } else {
          return prev + 1;
        }

      });

      return ()=>{clearInterval(intervel)}
    }, 50);
  }, []);
  return (
    <div className="app">
      <h1>React Progress Bar</h1>
      <ProgressBar value={progress}/>
      <span>{success?"Completed":"Loading"}</span>
      
    </div>
  );
};

export default App;
