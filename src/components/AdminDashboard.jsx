import WithAuth from "./WithAuth";

const Dashboard = () => {
  return (
    <div>
      <h1>Welcome to Admin Dashboard!</h1>
    </div>
  );
};

const AdminDashboard = WithAuth(Dashboard);

export default AdminDashboard;
