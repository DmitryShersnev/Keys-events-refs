import { useState } from "react";

function List({ lessons, handleClick }) {
  return (
    <ul>
      {lessons.map((item) => {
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
