import { useEffect, useRef, useState } from "react";

const UseRefDemo = () => {
  // eg 1 storing value without re-rendering
  const currentRef = useRef(0);
  const handleClick = () => {
    currentRef.current += 1;
    console.log(currentRef.current);
  };
  // eg 2 accessing DOM elements
  const [name, setName] = useState("Vinaya");
  const handleReset = () => {
    setName("");
    inputRef.current.focus();
    console.log("input ref........", inputRef);
  };
  const inputRef = useRef();
  const handleChange = () => {
    inputRef.current.style.color = "red";
  };
  // eg 3
  const [count, setCount] = useState(0);
  const prevCount = useRef();
  useEffect(() => {
    prevCount.current = count;
  }, [count]);
  // eg 4
  const [counter, setCounter] = useState(0);
  let timerRef = useRef(null);
  const startTimer = () => {
    timerRef.current = window.setInterval(() => {
      setCounter((prev) => prev + 1);
    }, 1000);
  };
  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current(null);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">UseRef hook</h1>
      <p>
        The useRef Hook lets you store a mutable value that persists across
        component renders. It is commonly used to access DOM elements or keep
        values without causing re-renders.
      </p>
      <ul className="my-4">
        <li>
          <b>It returns an object with a current property.</b>
        </li>
        <li>Its value persists between renders.</li>
        <li>Access value using .current</li>
        <li>Used for DOM access and persistent values</li>
        <li>Updating does not trigger re-render</li>
        <li>
          Best for storing timer, previous values, DOM ref., avoid re-renders
        </li>
      </ul>
      {/* eg 1  - check console for result*/}
      <div>
        <div>CurrentRef: {currentRef.current}</div>
        <button
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          onClick={handleClick}
        >
          Click
        </button>
      </div>
      {/* eg 2 -focus should be there on input when we click on reset , and change input color on click of change input button*/}
      <div className="my-6">
        <input
          className="w-50 rounded-md border border-gray-400 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          type="text"
          placeholder="Enter first name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          ref={inputRef}
        />
        <button
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 mx-4"
          onClick={handleReset}
        >
          Reset
        </button>
        <button
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          onClick={handleChange}
        >
          Change input
        </button>
      </div>
      {/* eg 3 */}
      <div>
        count: {count}
        <br />
        prev count: {prevCount.current}
        <br />
        <button
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          onClick={() => setCount(count + 1)}
        >
          Increment count
        </button>
      </div>
      {/* eg 4  */}
      <div className="my-6">
        counter: {counter}
        <br />
        <button
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 mr-4"
          onClick={startTimer}
        >
          Start
        </button>
        <button
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          onClick={stopTimer}
        >
          Stop
        </button>
      </div>
    </div>
  );
};

export default UseRefDemo;
