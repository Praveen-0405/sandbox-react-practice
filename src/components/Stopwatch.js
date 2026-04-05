import React, { useState, useRef } from "react";

const Stopwatch = () => {
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timerRef, setTimerRef] = useState(null);

  const startTimer = () => {
    if (!isRunning) {
      setIsRunning(true);
      const timeouttimer = setInterval(() => {
        setTimer((prev) => prev + 10);
      }, 10);
      setTimerRef(timeouttimer);
    }
  };

  const pauseTimer = () => {
    setIsRunning(false);
    clearInterval(timerRef);
  };

  const resetTimer = () => {
    setTimerRef(null);
    setTimer(0);
    pauseTimer();
  };

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = ms % 1000;

    return `${minutes.toString().padStart(2, "0")}:
    ${seconds.toString().padStart(2, "0")}:
    ${milliseconds.toString().padStart(3, "0")}`;
  };

  return (
    <div>
      <div className="stopwatch">
        {!isRunning && (
          <button onClick={startTimer} className="stopWatchButton">
            Start
          </button>
        )}
        {isRunning && (
          <button onClick={pauseTimer} className="stopWatchButton">
            Pause
          </button>
        )}
        <button onClick={resetTimer} className="stopWatchButton">
          Reset
        </button>
      </div>
      Timer : {formatTime(timer)}
    </div>
  );
};

export default Stopwatch;
