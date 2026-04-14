import { useState } from "react";

function ClickCounter() {
  const [clicks, setClicks] = useState(0);

  const handleClick = () => {
    console.log("Button clicked.");
    setClicks(prev => {
      const newVal = prev + 1;
      console.log(newVal);
      return newVal;
    });
  };

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
      <h2>Clicks: {clicks}</h2>
    </div>
  );
}

export default ClickCounter;