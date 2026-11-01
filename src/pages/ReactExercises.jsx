import { Link } from "react-router-dom";

const ReactExercises = () => {
  const exercises = [
    {
      id: 1,
      title: "Custom Hook: Fetch User Details",
      problem:
        "Create a custom hook called useUser(userId) to fetch user details.",
      description:
        "Handle loading, error and success states. Cancel previous requests when userId changes.",
    },
    {
      id: 2,
      title: "Search Filter",
      problem: "Create a search input to filter a list of users.",
      description:
        "Use useState to store the search text and filter users as the user types.",
    },
    {
      id: 3,
      title: "Tab Management",
      problem: "Build tabs that preserve their state when switching.",
      description:
        "Preserve each tab's filters, pagination and API data without unnecessary API calls.",
    },
  ];

  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold">React Practice Exercises</h1>
      <div className="grid grid-cols-2 gap-6">
        {exercises.map((exercise) => (
          <Link to="/react-exercises/fetch-users">
            <div
              key={exercise.id}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900"
            >
              <h2 className="mb-3 text-lg font-semibold">{exercise.title}</h2>
              <p className="mb-3 text-gray-700 dark:text-gray-300">
                <strong>Problem:</strong> {exercise.problem}
              </p>

              <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">
                <strong>Description:</strong> {exercise.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ReactExercises;
