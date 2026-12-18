import { useState } from "react";

const ConditionalRendering = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  let message;

  if (isLoggedIn) {
    message = <h2>Welcome Back!</h2>;
  } else {
    message = <h2>Please Login</h2>;
  }
  const login = true;

  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Conditional Rendering</h1>
      <p>
        Conditional Rendering means displaying different UI elements based on a
        condition. In simple words, we show or hide elements depending on a
        condition. React supports three common ways to perform conditional
        rendering:
      </p>
      <ol className="list-decimal pl-6">
        <li>if Statements</li>
        <li>Ternary Operators (? :)</li>
        <li>Logical AND Operator (&amp;&amp;)</li>
      </ol>
      <div className="mt-6">
        {/* if else condition  */}
        <p>
          We use if statements when we want to render different content based on
          a condition. <b>- Suitable for multiple or complex conditions.</b>
        </p>
        <u>{message}</u>
        <br />
        {/* Ternary operator - its like if else condition  */}
        <p>
          We use if statements when we want to render different content based on
          a condition. <b>- Shorter way of writing if-else.</b>
        </p>
        <u>{login ? "Welcome" : "Login"}</u>
        <br />
        <br />
        {/* Logical AND Operator */}
        <p>
          We use the logical AND operator when we want to display something only
          if a condition is true.{" "}
          <b>
            Use && when you want to display something only if the condition is
            true.
          </b>
        </p>
        <u>{login && "Welcome using && operator"}</u>
      </div>
    </div>
  );
};

export default ConditionalRendering;
