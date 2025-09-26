import React from "react";
import Header from "./component/header";
import Hero from "./component/hero";
import Blogs from "./component/blog";
import Footer from "./component/footer";
import "./App.css";

function App() {
  return (
    <div>
      <Header />
      <Hero />
      <Blogs />
      <Footer />
    </div>
  );
}

export default App;
