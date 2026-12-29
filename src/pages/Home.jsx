import React from "react";
import { About, Contact, Contributions, Experience, Hero, Navbar, StarsCanvas, Tech, Works } from "../components";
import Scene3D from "../components/Scene3D";
import Debug3D from "../components/Debug3D";

// ?nostars leaves out the second WebGL canvas, to narrow down a crash on a device.
const STARS = !new URLSearchParams(window.location.search).has("nostars");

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
