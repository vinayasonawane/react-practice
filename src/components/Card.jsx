const Card = (WrappedCmp) => {
  //- Card is a JavaScript function. - It accepts another component as an argument
  //- WrappedCmp is the parameter that receives that component.
  const NewCmp = (props) => {
    //create a new React component called NewCmp.
    //It accepts props because we may want to pass props to the original component.
    return (
      <div className="rounded-md border border-gray-300 p-4 shadow-md mt-4">
        <WrappedCmp {...props} />
      </div>
    );
  };
  return NewCmp;
  //   - Card = HOC function.
  // - Welcome = component passed as an argument.
  // - WrappedCmp = receives the Welcome component.
  // The HOC returns the newly created component i.e. NewCmp
  // in this HOC example, the styling logic is reusable.
};

export default Card;
