import { useState } from "react";

function List({ lessons }) {
  const [items, setItems] = useState(lessons);
  const handleClick = (id) => {
    const updatedItems = items.map((item) => {
      if (item.id === id) {
        return { ...item, name: "!!!" + item.name };
      }
      return item;
    });
    setItems(updatedItems);
  };
  return (
    <ul>
      {items.map((item) => {
        return (
          <li key={item.id}>
            {item.name}{" "}
            <button
              onClick={() => {
                handleClick(item.id);
              }}
            >
              click
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default List;
