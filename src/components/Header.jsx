import React, { useContext } from "react";
import { contextProvider } from "../context/MainContext";

const colors = ["red", "blue", "orange"];
const cars = ["BMW", "Tesla", "Mercedes"];

function Header() {
  const { dispatch } = useContext(contextProvider);

  return (
    <header className="p-4 bg-gray-800 text-white flex justify-between items-center">
      <a href="#" className="font-bold text-xl">Logo</a>

      <div className="flex gap-6">
        <div className="flex gap-2">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => dispatch({ type: "CHANGE_COLOR", payload: c })}
              className="px-3 py-1 rounded bg-gray-200 text-black hover:bg-gray-300"
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {cars.map((car) => (
            <button
              key={car}
              onClick={() => dispatch({ type: "CHANGE_CAR", payload: car })}
              className="px-3 py-1 rounded bg-gray-200 text-black hover:bg-gray-300"
            >
              {car}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;
