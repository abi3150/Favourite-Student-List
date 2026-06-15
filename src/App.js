import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route
          path="/favourites"
          element={<FavouriteStudents />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;