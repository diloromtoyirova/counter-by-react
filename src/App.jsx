import { useState } from "react";
import "./App.css";
function App() {
  const [count, setCount] = useState(0);
  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };
  const handleDecrement = () => {
    setCount((prevCount) => prevCount - 1);
  };
  const reset = () => {
    setCount(0);
  };
  return (
    <div className="counter">
      <div className="number">{count}</div>
      <div className="buttons">
        <div>
          <button onClick={handleIncrement} className="handleIncrement">
            +
          </button>
        </div>

        <button onClick={handleDecrement} className="handleDecrement">
          -
        </button>
        <button onClick={reset} className="reset">
          Reset
        </button>
      </div>
    </div>
  );
}
export default App;
