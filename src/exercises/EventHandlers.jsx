import { useRef, useState } from "react";

const EventHandlers = () => {
  // eg 1
  const [msg, setMsg] = useState("");
  const handleClick = () => {
    setMsg("Button Clicked!");
  };
  //   eg 2
  const [displayName, setDisplayname] = useState("");
  //   eg 3
  const [displayMsg, setDisplayMsg] = useState("");
  const handleSubmit = (event) => {
    event.preventDefault();
    setDisplayMsg("Form Submitted Successfully!");
  };
  //  eg 4
  const [welcomenote, SetWelcomenote] = useState("Welcome to React");
  const handleMouseOver = () => {
    SetWelcomenote("Mouse Over!");
  };
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Event handlers</h1>
      <p>
        Event handling means performing an action when a user interacts with a
        webpage, such as clicking a button, typing in an input field, or
        submitting a form.
      </p>
      <b>Common React Events</b>
      <ul>
        <li>onClick - When an element is clicked</li>
        <li>onChange - When input value changes</li>
        <li>onSubmit - When a form is submitted</li>
        <li>onMouseOver - When mouse moves over an element</li>
        <li>onKeyDown - When a keyboard key is pressed</li>
        <li>onFocus - When an element gets focus</li>
        <li>onBlur - When an element loses focus</li>
        <li>onDoubleClick - When an element is double-clicked</li>
      </ul>
      <div className="mt-6">
        <div className="mb-6">
          <p>
            1. onClick – Button Click Task: Create a button called "Click Me". -
            When clicked, display Button Clicked! on the webpage. - Use useState
            to display the message.
          </p>
          <button
            onClick={handleClick}
            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 mx-4"
          >
            Click me
          </button>
          <br /> {msg}
        </div>
        <div className="mb-6">
          <p>
            2. onChange – Input Change Task: Create a text input. - Allow the
            user to enter their name. - Display the entered name below the
            input. - Update the text whenever the user types.
          </p>
          <input
            type="text"
            placeholder="Enter name"
            value={displayName}
            onChange={(e) => setDisplayname(e.target.value)}
            className="w-50 rounded-md border border-gray-400 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
          <p>{displayName}</p>
        </div>
        <div className="mb-6">
          <p>
            3. onSubmit – Form Submission Task: Create a login form. - Add Email
            and Password fields. - Add a Submit button. - On submitting the
            form, display Form Submitted Successfully!. - Use
            event.preventDefault() to prevent page refresh.
          </p>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter email"
              className="w-50 rounded-md border border-gray-400 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <input
              type="password"
              placeholder="Enter password"
              className="w-50 rounded-md border border-gray-400 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <button
              type="submit"
              className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 mx-4"
            >
              Submit
            </button>
            <br />
            <p>{displayMsg}</p>
          </form>
        </div>
        <div className="mb-6">
          <p>
            4. onMouseOver – Mouse Hover Task: Create a heading saying "Welcome
            to React". - When the mouse moves over the heading, change its text
            to Mouse Over!. - Use onMouseOver.
          </p>
          <h3 onMouseOver={handleMouseOver}>{welcomenote}</h3>
        </div>
      </div>
    </div>
  );
};

export default EventHandlers;
