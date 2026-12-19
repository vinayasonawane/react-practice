import Card from "../components/Card";
import AdminDashboard from "../components/AdminDashboard";
import Welcome from "../components/Welcome";
import WithAuth from "../components/WithAuth";

const EnhancedWelcome = Card(Welcome);
const Dashboard = WithAuth(AdminDashboard);

// - Card = HOC function.
// - Welcome = component passed as an argument.
// - WrappedCmp = receives the Welcome component.
// - Card(Welcome) calls the HOC function.
const HOC = () => {
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">Higher Order Components</h1>
      <p>
        A Higher-Order Component (HOC) is a function that:
        <br />
        - Takes a component as an argument.
        <br />
        - Adds extra functionality to it.
        <br />- Returns a new component.
      </p>
      {/* Card is HOC used for below eg.  */}
      <EnhancedWelcome welcomeNote="HOC" />
      <br />
      {/* WithAuth is HOC used for below eg */}
      <p>With Auth example</p>
      <p>1. user with "user" role</p>
      <Dashboard role="user" />
      <br />
      <p>2. user with "admin" role</p>
      <Dashboard role="admin" />
    </div>
  );
};

export default HOC;
