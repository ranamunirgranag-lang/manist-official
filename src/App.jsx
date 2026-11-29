import React from 'react';
import Header from "./component/Header"; 
import Home from "./pages/home";
import Showcase from "./pages/showcase";
import About from "./pages/about";
import Contact from "./pages/contact";
import Footer from "./component/Footer"; 
import Admin from "./pages/admin";

function App() {
  if (window.location.pathname === '/admin') {
    return <Admin />;
  }

  return (
    <>
      <Header /> 
      <main>
        <Home />
        <Showcase />
        <About />
        <Contact />
      </main>
      <Footer /> 
    </>
  );
}

export default App;