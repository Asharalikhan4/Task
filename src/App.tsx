import "./App.css";
import { useState } from "react";

function App() {
  const initalPosition = {
    x: 10,
    y: 10
  };
  const [time, setTime] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [error, setError] = useState("");
  const [boxClickData, setBoxClickData] = useState([]);
  const [boxPosition, setBoxPosition] = useState(initalPosition);
  console.log(time);
  
  let interval;

  const handleReset = () => {
    setTime(0);
    setBoxClickData([]);
    setBoxPosition(initalPosition);
    clearInterval(interval)
  };

  const handleStart = () => {
    if (time) {
      interval = setInterval(() => {
        setBoxPosition(prev => ({
          ...prev,
          x: prev?.x + Math.random()?.toFixed(2)*100,
          y: prev?.y + Math.random()?.toFixed(2)*100
        }))
      }, time*1000);
    } else {
      setError("Please enter time first");
    }
  };
  
  console.log("working", boxPosition)

  const boxClick = (time) => {
    setBoxClickData([...boxClickData, time]);
  };

  console.log("boxclick", Math.random()?.toFixed(2)*100);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8}}>
      <h1>Game Hunt</h1>
      <div>
        <input
          placeholder="Enter time (time will be in sec)"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        {error ? <div>{error}</div> : null}
      </div>
      <div style={{ display: "flex", gap: 5 }}>
        <button onClick={handleStart}>Start</button>
        <button>Pause</button>
        <button onClick={handleReset}>Reset</button>
      </div>
      
      {/* Box */}
      <div style={{ border: "2px solid blue", height: 100, width: "100%" }}>
        <div
          style={{
            position: "absolute",
            backgroundColor: "red",
            height: 20,
            width: 20,
            cursor: "pointer",
            top: boxPosition?.x,
            right: boxPosition?.y
          }}
          onClick={() => boxClick(10)}
        ></div>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <td>Mouse Click Number</td>
            <td>Reaction time</td>
          </tr>
        </thead>
        <tbody>
          {boxClickData?.length > 0 ? (
            boxClickData?.map((data, index) => (
              <tr>
                <td>{index + 1}</td>
                <td>{data}s</td>
              </tr>
            ))
          ) : (
            <div>Not Clicked yet.</div>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
