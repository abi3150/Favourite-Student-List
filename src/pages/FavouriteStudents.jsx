import { useContext } from "react";
import { Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";

function FavouriteStudents() {
  const { favourites, removeFavourite } =
    useContext(StudentContext);

  return (
    <div className="p-5">
      <div className="flex justify-between mb-5">
        <h1 className="text-3xl font-bold">
          Favourite Students
        </h1>

        <Link
          to="/"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Student List
        </Link>
      </div>

      {favourites.length === 0 ? (
        <p>No favourite students added yet</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {favourites.map((student) => (
            <div
              key={student.id}
              className="bg-white p-5 rounded shadow"
            >
              <h2 className="text-xl font-bold">
                {student.name}
              </h2>

              <p>Roll No : {student.rollNo}</p>

              <button
                onClick={() =>
                  removeFavourite(student.id)
                }
                className="mt-3 bg-red-500 text-white px-4 py-2 rounded"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavouriteStudents;