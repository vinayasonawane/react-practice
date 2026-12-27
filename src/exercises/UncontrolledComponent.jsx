import { useRef } from "react";

const UncontrolledComponent = () => {
  const nameRef = useRef();
  const mailRef = useRef();
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(nameRef.current.value);
    console.log(mailRef.current.value);
  };
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Uncontrolled Component</h1>
      <p className="mb-4">
        DOM manages values
        <br />
        We use defaultValue in uncontrolled inputs.
        <br />
        The DOM manages the input value. React provides only its initial value.
        <br />
        useRef reads the value of an uncontrolled input.
        <br />
        use: Simple forms where you only need the value when submitting.
      </p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          defaultValue=""
          name="name"
          placeholder="Name"
          ref={nameRef}
          className="border p-2 rounded mb-2"
        />
        <br />
        <input
          type="text"
          defaultValue=""
          name="email"
          placeholder="Email"
          ref={mailRef}
          className="border p-2 rounded mb-2"
        />
        <br />
        <button className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50">
          Submit
        </button>
      </form>
    </div>
  );
};

export default UncontrolledComponent;
