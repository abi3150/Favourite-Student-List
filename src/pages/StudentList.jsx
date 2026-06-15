import { useContext } from "react";
import { Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";

function StudentList() {
  const { addFavourite } = useContext(StudentContext);

  const students = [
    { id: 1, name: "Abirami", rollNo: "101" },
    { id: 2, name: "Barath", rollNo: "102" },
    { id: 3, name: "Magavathi", rollNo: "103" },
    { id: 4, name: "Swathi", rollNo: "104" },
    { id: 5, name: "Sandhiya", rollNo: "105" },
  ];

  return (
    <div className="p-5">
      <div className="flex justify-between mb-5">
        <h1 className="text-3xl font-bold">
          Student List
        </h1>

        <Link
          to="/favourites"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Favourite Students
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {students.map((student) => (
          <div
            key={student.id}
            className="bg-white p-5 rounded shadow"
          >
            <h2 className="text-xl font-bold">
              {student.name}
            </h2>

            <p>Roll No : {student.rollNo}</p>

            <button
              onClick={() => addFavourite(student)}
              className="mt-3 bg-green-500 text-white px-4 py-2 rounded"
            >
              Add to Favourite
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentList;