import { useCallback, useEffect, useState } from "react";
import UseCallbackChild from "./UseCallbackChild";

const UseCallback = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log("useEffect calls last");
  }, []);
  const interview = useCallback(() => {
    console.log("callback function");
  }, []);
  return (
    <div className="container mx-auto p-6">
      {console.log("DOM render")}
      <h1 className="mb-6 text-2xl font-bold">UseCallback hook</h1>
      <p>useCallback is a React Hook that memoizes a function.</p>
      <p>
        In React, every time a component re-renders, all functions inside it are
        recreated. This can cause unnecessary re-renders in child components,
        especially when functions are passed as props.
      </p>
      <br />
      <h2 className="font-bold">When to use useCallback?</h2>
      <ul className="mb-4">
        <li>Passing functions as props to child components</li>
        <li>Using React.memo in child components</li>
        <li>Preventing unnecessary re-renders</li>
        <li>Optimizing performance in large applications</li>
      </ul>
      <b>{count}</b>
      <br />
      <button
        onClick={() => {
          setCount(count + 2);
        }}
      >
        Add
      </button>
      <p>
        check console ---- child comp. not re-renders, we've used useCallback in
        the function
      </p>
      <UseCallbackChild interview={interview} />
    </div>
  );
};

export default UseCallback;
