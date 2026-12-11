import { useSelector } from "react-redux";

const UserDetails = () => {
  const user = useSelector((state) => state.user);

  return (
    <>
      <p>
        Name: <b>{user.name}</b>
      </p>
      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
    </>
  );
};

export default UserDetails;
