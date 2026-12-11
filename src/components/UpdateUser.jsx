import { useDispatch } from "react-redux";
import { updateName, resetUser } from "../redux/userSlice";

const UpdateUser = () => {
  const dispatch = useDispatch();

  return (
    <>
      <button
        onClick={() => dispatch(updateName("User 2"))}
        className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
      >
        Change Name
      </button>
      <button
        onClick={() => dispatch(resetUser())}
        className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer ml-2"
      >
        Reset
      </button>
    </>
  );
};

export default UpdateUser;
