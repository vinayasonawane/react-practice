import { useEffect } from "react";

const UseEffectCleanup = () => {
  useEffect(() => {
    const timer2 = setTimeout(() => {
      console.log("Running setTimeout...");
    }, 1000);

    const timer = setInterval(() => {
      console.log("Running setInterval...");
    }, 1000);

    return () => {
      clearInterval(timer);
      clearTimeout(timer2);
      console.log("Timer stopped");
    };
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">UseEffect Cleanup</h1>
      <p>
        A cleanup function in useEffect is a function returned from useEffect
        that cleans up or stops side effects, such as timers, event listeners,
        subscriptions, or ongoing API requests.
        <br />
        useEffect starts something, and its cleanup function stops or removes it
        when it is no longer needed.
      </p>
      <p>
        It runs:
        <br />
        1. Before the effect runs again when its dependencies change.
        <br />
        2. When the component unmounts (is removed from the UI).
        <br />
        <small>*** Check demo in console ***</small>
      </p>
      {/* <p>
        <b>setTimeout() and setInterval()</b> - are browser/JavaScript timing
        APIs.
      </p>
      <p>
        setTimeout() -Executes once after a delay
        <br />
        setInterval() -Executes repeatedly at intervals
        <br />
        clearTimeout() -Cancels a pending timeout
        <br />
        clearInterval() -Stops an interval
      </p> */}
    </div>
  );
};

export default UseEffectCleanup;
