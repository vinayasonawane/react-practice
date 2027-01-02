import { useMemo, useState } from "react";

const UseMemo = () => {
  const [plus, setPlus] = useState(0);
  const [minus, setMinus] = useState(100);
  const multiply = () => {
    console.log("multiply re-render........");
    return plus * 2;
  };
  const division = useMemo(() => {
    console.log("division re-render.........");
    return plus / 2;
  }, [plus]);
  return (
    <div className="container mx-auto p-6">
      {console.log("DOM render.....")}
      <h1 className="mb-6 text-2xl font-bold">UseMemo hook</h1>
      <p>
        useMemo is a React Hook used to optimize performance by memoizing a
        calculated value. It recomputes the value only when one of its
        dependencies changes, helping avoid unnecessary expensive calculations
        during re-renders.
      </p>
      <p>
        Usecase: When a component performs expensive calculations, such as
        filtering, sorting or processing large datasets.
      </p>
      <div className="mt-4">
        <button
          className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700 mr-6"
          onClick={() => setPlus(plus + 1)}
        >
          Addition
        </button>
        <span>{plus}</span>
        <div className="my-4">
          <strong>{multiply()} </strong>
          <p>
            Observe multiply console, it re-renders even if there is no change.
            (multiply values are depend on addition value) It re-renders even
            when Subtraction calculations happen.
          </p>
        </div>
        <div className="my-4">
          <strong>{division} </strong>
          <p>
            Observe division console. It does not re-render until we click
            Addition (division values are depend on addition value) It renders
            only when addition calculations happen.
          </p>
        </div>
        <button
          className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700 mr-6"
          onClick={() => setMinus(minus - 1)}
        >
          Subtraction
        </button>
        <span>{minus}</span>
      </div>
    </div>
  );
};

export default UseMemo;
