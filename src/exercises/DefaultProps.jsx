import Welcome from "../components/Welcome";

const DefaultProps = () => {
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Default Props</h1>
      <p>
        Default props are used to set default values for props in a React
        component. If a prop is not provided, the default value will be used
        instead.
      </p>
      <ul className="list-inside list-disc">
        <li>
          We use default props to provide fallback values for component props.
        </li>
        <li>To avoid undefined prop values.</li>
        <li>We can use multiple default props in a single component.</li>
      </ul>
      <div className="my-6">
        <p>example of default props: using values</p>
        <Welcome welcomeNote="default props example" />
        <p>
          example of default props: without values (react app is a default
          value)
        </p>
        <Welcome />
      </div>
    </div>
  );
};

export default DefaultProps;
