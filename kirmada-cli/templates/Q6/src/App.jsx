import { useEffect, useState } from "react";

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Update the clock state every 1000 milliseconds (1 second)
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup function runs when the component unmounts
    return () => {
      clearInterval(timerId);
    };
  }, []);

  return (
    <div className="container">
      <h1>Live Digital Clock (useEffect)</h1>
      <p>Current Date: {currentTime.toLocaleDateString()}</p>
      <div className="clock-display">{currentTime.toLocaleTimeString()}</div>
      <p>Updates automatically every second with interval cleanup.</p>
    </div>
  );
}

export default App;
