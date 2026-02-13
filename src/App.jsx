import React from "react";
import Header from "./components/Header";
import Team from "./components/Team";
import Products from "./components/Products";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Team />
        <Products />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;