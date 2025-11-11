import "./App.css";
import List from "./List";
import { useRef, useState } from "react";

function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Keys" },
    { id: 2, name: "Events" },
    { id: 3, name: "Fragment" },
    { id: 4, name: "StrictMode" },
  ]);
  const handleClick = (id) => {
    const updatedItems = items.map((item) => {
      if (item.id === id) {
        return { ...item, name: "!!!" + item.name };
      }
      return item;
    });
    setItems(updatedItems);
  };
  const [inputValue, setInputValue] = useState("");

  const inputRef = useRef(null);
  const focusInput = () => {
    inputRef.current.focus();
  };
  const handleChange = (event) => {
    setInputValue(event.target.value);
  };
  const addToList = (e) => {
    if (e.key === "Enter") {
      setItems([...items, { id: items.length + 1, name: inputValue }]);
      setInputValue("");
    }
  };
  return (
    <>
      <input
        value={inputValue}
        ref={inputRef}
        onChange={(event) => {
          handleChange(event);
        }}
        onKeyDown={addToList}
      />
      <button onClick={focusInput}>focus on Input</button>
      <List lessons={items} handleClick={handleClick} />
    </>
  );
}

export default App;
