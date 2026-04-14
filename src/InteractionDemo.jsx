import { useState } from "react";

function InteractionDemo() {
  const [clicks, setClicks] = useState(0);
  const [bgColor, setBgColor] = useState("white");
  const [inputValue, setInputValue] = useState("");

  const handleClick = () => {
    console.log("Button clicked.");
    setClicks(prev => prev + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submission blocked.");
  };

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
      <h2>Clicks: {clicks}</h2>

      <div
        onMouseOver={() => setBgColor("yellow")}
        onMouseOut={() => setBgColor("white")}
        style={{ width: "200px", height: "100px", backgroundColor: bgColor }}
      >
        Hover over me
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
      <p>Current Input: {inputValue}</p>
    </div>
  );
}

export default InteractionDemo;
