import { useEffect, useRef, useState } from "react";

function App() {
  // Create a reference for the input DOM element
  const inputRef = useRef(null);
  const [text, setText] = useState("");

  // Automatically focus the input box once when the component mounts
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleFocusAgain = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="container">
      <h1>Automatic Input Focus (useRef)</h1>
      <p>
        When this page loads, the input box below is automatically focused
        using <code>useRef()</code> and <code>useEffect()</code>.
      </p>

      <div>
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing immediately..."
        />
        <button type="button" onClick={handleFocusAgain}>
          Focus Input
        </button>
      </div>

      {text && <p>You typed: {text}</p>}
    </div>
  );
}

export default App;
