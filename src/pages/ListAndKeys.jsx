const ListAndKeys = () => {
  const fruits = ["banana", "apple", "mango", "orange", "pear"];
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">List and Keys</h1>
      <p>
        In React, Lists and Keys are used to display multiple items dynamically.
        When rendering lists, React expects each list item to have a unique key
        prop. A key is a special attribute that helps React identify which items
        have been added, removed, or updated.
      </p>
      <div className="mt-4">
        <h2 className="mb-2 text-lg font-semibold">Why keys are important</h2>
        <p>
          React uses keys to optimize the update process. When a list changes,
          React compares the previous list with the new list. Keys help React:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-6">
          <li>Identify which item changed</li>
          <li>Identify which item was added</li>
          <li>Identify which item was removed</li>
        </ul>
      </div>
      <div className="mt-6">
        <ul>
          {fruits.map((fruit, index) => (
            <li key={index}>{fruit}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ListAndKeys;
