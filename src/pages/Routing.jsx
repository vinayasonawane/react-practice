import { Link, useLocation, useNavigate } from "react-router-dom";

const Routing = () => {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <div className="container mx-auto p-6">
      <div>
        <h1 className="mb-6 text-2xl font-bold">Dynamic Routing</h1>
        <p>We use route parameters (:id) to make routing dynamic.</p>
        <p>Route parameter = Dynamic value in URL (:id).</p>
        {/* - Link → Normal navigation.
- NavLink → Navigation + active styling. */}

        {/* - Link – used for navigation through JSX.
- useNavigate – used for navigation through JavaScript functions, such as after login, form submission, or button clicks. */}
        <div className="mt-6">
          <h2 className="font-bold">Product links</h2>
          <Link to="/routing/1" className="text-blue-600 hover:text-blue-800">
            Product 1
          </Link>
          <br />
          <Link to="/routing/2" className="text-blue-600 hover:text-blue-800">
            Product 2
          </Link>
          <br />
          <Link to="/routing/3" className="text-blue-600 hover:text-blue-800">
            Product 3
          </Link>
        </div>
      </div>
      <div className="mt-6">
        <h1 className="mb-6 text-2xl font-bold">
          useHistory / useNavigate hook -Navigate between pages
        </h1>
        <p>
          useHistory() React Router hook - allows us to navigate
          programmatically between pages.
          <br />
          React Router v6 introduced a simpler navigation API called
          useNavigate.
        </p>
        <button
          onClick={() => navigate("/usestate")}
          className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700 mr-6"
        >
          Go to usestate hook
        </button>
        <button
          onClick={() => navigate(-1)}
          className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700 mr-6"
        >
          Go back
        </button>
        <button
          onClick={() => navigate(1)}
          className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700 mr-6"
        >
          Go Forward
        </button>
      </div>
      <div className="mt-6">
        <h1 className="mb-6 text-2xl font-bold">
          useLocation() React Router hook - used to get information about the
          current URL.
        </h1>
        <p>
          It tells us which URL the user is currently visiting. It returns the
          current location object.
          <br />- It helps access pathname, search, hash and state.
          <br />- useful when you need to read the current URL and perform some
          logic based on it
        </p>
        <p className="mt-4">
          current location: <b>{location.pathname}</b>
        </p>
      </div>
      <div className="mt-6">
        <h1 className="mb-6 text-2xl font-bold">
          useParams() React Router hook - Read dynamic URL parameters
        </h1>
        <p>Real-world usage </p>– Fetch product details <br /> -use the ID to
        fetch the corresponding product from an API.
        <p>eg. added in product details page - click on above Product links</p>
      </div>
    </div>
  );
};

export default Routing;
