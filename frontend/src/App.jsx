import { useState } from "react";
import Navbar from "./components/Navbar";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar 
        title="FindIt AI"
        tagline="Lost something? Let's help you lose it."
      />

      <h1>Welcome to FindIt AI</h1>
      
      <h2>Count: {count}</h2>

      <button onClick={() => {setCount((previousCount) => previousCount + 1);}}>
        Increase Count
      </button>

      <button onClick={() => setCount(count-1)}>
        Decrease Count
      </button>
    </>
  );
}

export default App;