import React from "react";
import MainContext from "./context/MainContext";
import Header from "./components/Header";
import Info from "./components/Info";
import Footer from "./components/Footer";

function App() {
  return (
    <MainContext>
      <Header />
      <Info />
      <Footer />
    </MainContext>
  );
}

export default App;
