import { useEffect, useLayoutEffect, useRef, useState } from "react";

const UseLayoutEffect = () => {
  const [height, setHeight] = useState(0);
  const boxRef = useRef(null);
  useEffect(() => {
    console.log("useEffect running......");
  }, []);
  useLayoutEffect(() => {
    const boxHeight = boxRef.current.offsetHeight;
    setHeight(boxHeight);
    console.log("uselayouteffect running.......");
  }, []);
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">UseLayoutEffect hook</h1>
      <p>
        useLayoutEffect is a React Hook that runs synchronously after React
        updates the DOM but before the browser paints the screen.
        <br />
        "useLayoutEffect and useEffect - Both hooks are used to perform side
        effects in React. The main difference is timing. useLayoutEffect runs
        after the DOM is updated but before the browser paints the screen, while
        useEffect runs after the browser paints the UI."
      </p>
      <ul className="my-2" ref={boxRef}>
        <li>Common use cases:</li>
        <li>- Measure element width and height.</li>
        <li>- Get element position.</li>
        <li>- Adjust scroll position.</li>
        <li>- Prevent visual flickering during layout changes.</li>
      </ul>
      <p>
        - useEffect – Generally runs after the browser paints. <br />-
        useLayoutEffect – Runs before the browser paints.
      </p>
      <div className="mt-6">
        list height measured using useLayouteffect: {height}px
      </div>
      <div className="mt-6" style={{ height: height, border: "1px solid" }}>
        applying same height to this div
      </div>
    </div>
  );
};

export default UseLayoutEffect;
