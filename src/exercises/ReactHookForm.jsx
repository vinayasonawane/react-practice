import { useForm } from "react-hook-form";

const ReactHookForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  // useForm() initializes React Hook Form.
  // It gives us useful methods: register, handlesubmit, errors

  //   register
  //   - Registers the input with React Hook Form.
  // - Connects the input using a ref.
  // - Tracks its value.
  // - Handles its events.
  // {...register} - The spread syntax passes  properties (name, onChange, onBlur and ref) to the input.

  // handleSubmit
  //   1. Validates the form.
  // 2. If validation succeeds, calls onSubmit with the form data.

  // errors
  // React Hook Form exposes validation errors through formState.errors.

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">React Hook Form</h1>
      <p className="mb-4">
        Library used to manage forms in React.
        <br />
        It makes form handling easier by reducing boilerplate code and
        simplifying validation.
        <br />
        React Hook Form uses uncontrolled inputs by default, using refs
        internally.
      </p>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input
            type="text"
            placeholder="Enter name"
            {...register("name", {
              required: "Name is required",
            })}
            className="border p-2 rounded mb-1"
          />
          <p className="text-red-500">{errors.name?.message}</p>
        </div>
        <div className="my-4">
          <input
            type="email"
            className="border p-2 rounded mb-1"
            placeholder="Enter email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Invalid email address",
              },
            })}
          />
          <p className="text-red-500">{errors.email?.message}</p>
        </div>

        {/* Password */}
        <div>
          <input
            className="border p-2 rounded mb-1"
            type="password"
            placeholder="Enter password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Minimum 6 characters required",
              },
            })}
          />
          <p className="text-red-500">{errors.password?.message}</p>
        </div>
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default ReactHookForm;
