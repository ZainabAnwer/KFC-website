import React from "react";
import Navbar from "./Components/Navbar";
import HeroSection from "./Components/HeroSection";
import MenuSection from "./Components/MenuSection";
import TopDeals from "./Components/TopDeals";
import FeaturesSection from "./Components/FeaturesSection";
import Footer from "./Components/Footer";


function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      <MenuSection />
      <TopDeals />
          <FeaturesSection />
          <Footer />
          
    </div>
  );
}

export default App;
