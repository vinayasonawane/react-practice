const WithAuth = (WrappedCmp) => {
  const NewComp = (props) => {
    if (props.role !== "admin") {
      return <h2>Please login!</h2>;
    }
    return (
      <div>
        <WrappedCmp {...props} />
      </div>
    );
  };
  return NewComp;
};

export default WithAuth;
