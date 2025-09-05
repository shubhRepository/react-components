import { useState } from "react";

function ProgressBars() {
  const [value, setValue] = useState(0);

  function decrementByTen(): void {
    setValue((prevVal) => {
      const nextVal = prevVal - 10;
      return nextVal < 0 ? 0 : nextVal;
    });
  }

  function incrementByTen(): void {
    setValue((prevVal) => {
      const nextVal = prevVal + 10;
      return nextVal > 100 ? 100 : nextVal;
    });
  }

  return (
    <div>
      <h1>Progress Bar</h1>
      <input type="range" min={0} max={100} value={value} />
      <button onClick={decrementByTen}>-10%</button>
      <button onClick={incrementByTen}>+10%</button>
    </div>
  );
}

export default ProgressBars;
