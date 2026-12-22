"use client";

import { useRef } from "react";

export default function Counter() {
  const countRef = useRef(0);

  function handleClick() {
    countRef.current += 1;

    console.log(countRef.current);
  }
  return (
    <div>
      <button onClick={handleClick}>Click Me</button>

      <p>{countRef.current}</p>
    </div>
  );
}
