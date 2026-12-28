import { useState } from "react";

const ControlledComponent = () => {
  const [formData, setFormData] = useState({
    name: "",
    mail: "",
    gender: "",
  });
  // React controls the input value using the name, mail state variable.

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    console.log(event);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // It prevents the browser's default form submission, which would normally reload or navigate the page.
  };
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Controlled Component</h1>
      <p className="mb-4">
        An input form element whose value is controlled by react is controlled
        component.
        <br />
        We use value in controlled inputs
        <br />
        React controls the input value using state.
        <br />
        use: Live validation, dynamic forms, conditional buttons, search fields.
      </p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          className="border p-2 rounded mb-2"
          value={formData.name}
          onChange={handleChange}
          name="name"
        />
        <br />
        <input
          type="text"
          placeholder="Email"
          className="border p-2 rounded mb-2"
          value={formData.mail}
          onChange={handleChange}
          name="mail"
        />
        <br />
        <select
          name="gender"
          value={formData.gender}
          className="border p-2 rounded mb-2"
          onChange={handleChange}
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <br />
        <button
          className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
          disabled={!formData.name.trim()}
        >
          {/* trim() removes spaces from the beginning and end of a string. */}
          Submit
        </button>
      </form>
      <p>Name: {formData.name}</p>
      <p>Mail: {formData.mail}</p>
      <p>Gender: {formData.gender}</p>
    </div>
  );
};

export default ControlledComponent;
