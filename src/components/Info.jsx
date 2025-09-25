import React, { useContext } from "react";
import { contextProvider } from "../context/MainContext";

function Info() {
  const { state } = useContext(contextProvider);

  return (
    <main className="flex justify-center items-center h-[70vh]">
      <h1
        className="text-3xl font-bold text-white px-6 py-4 rounded"
        style={{ backgroundColor: state.color }}
      >
        {state.car ? state.car : "Bu yerda rang o'zgaradi"}
      </h1>
    </main>
  );
}

export default Info;
