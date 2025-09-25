import React, { createContext, useReducer } from "react";

export const contextProvider = createContext();

const initialState = {
  color: "red",
  car: ""
};

const reducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_COLOR":
      return { ...state, color: action.payload };
    case "CHANGE_CAR":
      return { ...state, car: action.payload };
    default:
      return state;
  }
};

function MainContext({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <contextProvider.Provider value={{ state, dispatch }}>
      {children}
    </contextProvider.Provider>
  );
}

export default MainContext;
