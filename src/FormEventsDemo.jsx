import { useState } from "react";

function FormEventsDemo() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submission blocked.");
  };

  const alertID = (id) => alert(id);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") console.log("Enter Pressed.");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search..."
        />
        <button type="submit">Submit</button>
      </form>
      <p>Current Input: {searchQuery}</p>

      <button onClick={() => alertID(101)}>Alert ID</button>

      <input
        type="text"
        placeholder="Press Enter"
        onKeyDown={handleKeyDown}
      />
    </div>
  );
}

export default FormEventsDemo;