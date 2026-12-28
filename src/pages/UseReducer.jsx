import { useReducer } from "react";

const UseReducer = () => {
  const initialState = 0;
  // reducer accepts 2 values - current state and
  const reducer = (state, action) => {
    switch (action) {
      case "Increment":
        return state + 1;
      case "Decrement":
        return state - 1;
      case "Reset":
        return initialState;
      default:
        return state;
    }
  };
  const [count, dispatch] = useReducer(reducer, initialState);
  // dispatch calls reducer function

  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">UseReducer hook</h1>
      <p className="mb-4">
        useReducer is a React Hook used to manage state, especially when the
        state logic is complex or involves multiple related actions.
      </p>
      <ul>
        <li>
          It takes a reducer function and an initial state, and returns the
          current state and a dispatch function.
        </li>
        <li>
          When an action is dispatched, the reducer receives the current state
          and action, processes the logic, and returns the updated state.{" "}
        </li>
        <li>
          useState is suitable for simple state updates, whereas useReducer is
          useful when state transitions involve multiple actions or complex
          logic.
        </li>
      </ul>
      <h2 className="mb-2 text-1xl font-bold">{count}</h2>
      <button
        className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700 mr-6"
        onClick={() => dispatch("Increment")}
      >
        Increment
      </button>
      <button
        className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700 mr-6"
        onClick={() => dispatch("Decrement")}
      >
        Decrement
      </button>
      <button
        className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700 mr-6"
        onClick={() => dispatch("Reset")}
      >
        Reset
      </button>
    </div>
  );
};

export default UseReducer;
