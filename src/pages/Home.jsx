import React, { Suspense } from "react";
import { About, Contact, Contributions, Experience, Hero, Navbar, StarsCanvas, Tech, Works } from "../components";
import CanvasBoundary from "../components/CanvasBoundary";

const Home = () => (
  <div className="relative z-0 bg-primary">
    <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
      <Navbar /><Hero />
    </div>
    <About /><Works /><Contributions /><Experience /><Tech />
    <div className="relative z-0"><Contact /><CanvasBoundary><Suspense fallback={null}><StarsCanvas /></Suspense></CanvasBoundary></div>
  </div>
);

export default Home;
