import React from "react";
import Home from "./components/Home";
import MyIntro from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Achievement from "./components/Achievement";
import Portfolio from "./components/Portfolio";
import Footer from "./components/Footer";
import Certification from "./components/Certification";
import Header from "./components/Header";
import 'boxicons/css/boxicons.min.css';


const App = () => {
  return (
    <>
    <Header/>
      <main>
        <Home />
        <MyIntro />
        <Experience />
        <Skills />
        <Achievement />
        <Portfolio />
        <Certification />
      </main>
      <Footer />
    </>
  );
};

export default App;
