import { createContext, useState } from "react";

export const StudentContext = createContext();

function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const addFavourite = (student) => {
    const exists = favourites.find(
      (item) => item.id === student.id
    );

    if (!exists) {
      setFavourites([...favourites, student]);
    }
  };

  const removeFavourite = (id) => {
    setFavourites(
      favourites.filter((item) => item.id !== id)
    );
  };

  return (
    <StudentContext.Provider
      value={{
        favourites,
        addFavourite,
        removeFavourite,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentProvider;