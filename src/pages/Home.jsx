import React from "react";
import { About, Contact, Contributions, Experience, Hero, Navbar, StarsCanvas, Tech, Works } from "../components";
import Scene3D from "../components/Scene3D";
import Debug3D from "../components/Debug3D";

// Phones get one WebGL context, for the desk. The stars would be a second one.
const STARS = !window.matchMedia("(max-width: 768px)").matches;

const Home = () => (
  <div className="relative z-0 bg-primary">
    <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
      <Debug3D /><Navbar /><Hero />
    </div>
    <About /><Works /><Contributions /><Experience /><Tech />
    <div className="relative z-0"><Contact />{STARS && <Scene3D><StarsCanvas /></Scene3D>}</div>
  </div>
);

export default Home;
