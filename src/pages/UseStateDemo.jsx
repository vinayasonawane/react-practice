import { useState } from "react";

const UseStateDemo = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="container mx-auto p-6">
      {console.log("UseStateDemo rendered")}
      <h1 className="mb-6 text-2xl font-bold">UseState hook</h1>
      <p className="mb-2">
        In React, state is a component's built-in memory. State is an object
        used to store data inside the component. When state changes, React
        automatically re-renders the component and updates the UI.
      </p>
      <pre>
        const [state, setState] = useState(initialValue);
        <br />
        state — the current value.
        <br />
        setState — the function used to change the value. initialValue — the
        starting value.
      </pre>
      <div className="mt-6">
        <h2 className="mb-6 text-2xl font-bold">{count}</h2>
        <button
          className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700 mr-6"
          onClick={() => {
            setCount(count + 1);
          }}
        >
          Count ++
        </button>
        <button
          className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700  mr-6"
          onClick={() => {
            setCount(count - 1);
          }}
        >
          Count --
        </button>
        <button
          className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700"
          onClick={() => {
            setCount(0);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default UseStateDemo;
