import "./App.css";
import List from "./List";
import { useRef } from "react";

function App() {
  const inputRef = useRef(null);
  const focusInput = () => {
    inputRef.current.focus();
  };
  return (
    <>
      <input ref={inputRef} />
      <button onClick={focusInput}>focus on Input</button>
      <List
        lessons={[
          { id: 1, name: "Keys" },
          { id: 2, name: "Events" },
          { id: 3, name: "Fragment" },
          { id: 4, name: "StrictMode" },
        ]}
      />
    </>
  );
}

export default App;
