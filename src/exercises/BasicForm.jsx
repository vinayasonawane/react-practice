import { useState } from "react";

const BasicForm = () => {
  const [name, setName] = useState(0);
  const handleChange = (event) => {
    // console.log(event.target.value);
    setName(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // console.log(event);
    alert(`Hello, ${name}`);
  };

  // onChange={handleChange} – Calls the function whenever the input value changes.
  // event – event is an object that React passes automatically to your event handler when an event occurs. It contains information about what happened and which element triggered it.
  // target - target refers to the HTML element on which the event occurred.
  // event.target.value – Gives the current value entered by the user.
  // onSubmit - onSubmit is an event handler that runs when a form is submitted.
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Basic form</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          className="border p-2 rounded"
          onChange={handleChange}
          name="name"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded ml-2"
        >
          Submit
        </button>
      </form>
      <p>Entered name: {name}</p>
    </div>
  );
};

export default BasicForm;
