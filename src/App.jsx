import { useState } from "react";
import "./App.css";

function App() {
  // let count = 0;
  let [count, setCount] = useState(0);

  const inc = () => {
    setCount(count + 1);
  };
  const dec = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };
  const reset = () => {
    if (count !== 0) {
      setCount(0);
    }
  };

  const incBy5 = () => {
    setCount(count + 5);
  };
  const decBy5 = () => {
    if (count >= 5) {
      setCount(count - 5);
    }
  };

  return (
    <div className="container">
      <h1 className="counter-title">Count value is: {count}</h1>
      <div className="button-group">
        <button className="btn btn-increment" onClick={inc}>
          increment
        </button>
        <button className="btn btn-increment-5" onClick={incBy5}>
          increment by 5
        </button>
      </div>
      <div className="button-group">
        <button className="btn btn-decrement" onClick={dec}>
          decrement
        </button>
        <button className="btn btn-decrement-5" onClick={decBy5}>
          decrement by 5
        </button>
      </div>
      <div className="button-group">
        <button className="btn btn-reset" onClick={reset}>
          reset
        </button>
      </div>
    </div>
  );
}

export default App;
