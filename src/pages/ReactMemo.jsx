import { useState } from "react";
import Welcome from "../components/Welcome";

const ReactMemo = () => {
  const [count, setCount] = useState(0);
  console.log("React memo render ....");
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">React Memo</h1>
      <p>
        React.memo is a higher-order component that boosts performance by
        preventing unnecessary re-renders of functional components. In simple
        terms, it caches the component's last rendered output, performs a
        shallow comparison between the previous and new props, and only
        re-renders the component if those props actually change.
      </p>
      <b>
        "React.memo caches a component and only re-renders it when its props
        change."
      </b>
      <br />
      <b>
        babel-plugin-react-compiler - this plugin automatically optimize React
        components and reduce unnecessary recalculations and re-renders. React
        Compiler optimize, so manual optimization - React.memo, usememo,
        useCallback is not required.
      </b>
      <div className="mt-4">
        {count}
        <br />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded "
          onClick={() => setCount(count + 1)}
        >
          Add
        </button>
        <br />
        <Welcome />
        <p>
          welcome component will not render when we click "add" button. Added
          React.memo in welcome component
        </p>
      </div>
    </div>
  );
};

export default ReactMemo;
