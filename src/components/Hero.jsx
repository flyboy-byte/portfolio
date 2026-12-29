import React, { Suspense } from "react";
  import { motion } from "framer-motion";
  import { styles } from "../styles";
  import { ComputersCanvas } from "./canvas";
import CanvasBoundary from "./CanvasBoundary";
  import Typewriter from "typewriter-effect";
  const Hero = () => (
    <section className="relative w-full h-screen mx-auto">
      <div className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}>
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>
        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#915EFF] to-[#ffb340]">Logan</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            I work on{" "}
            <Typewriter options={{
              strings: ["Automotive Diagnostics","Embedded Systems","Ham Radio","Linux & Open Source","3D Printing & CAD"],
              autoStart: true, loop: true, loopCount: Infinity, deleteSpeed: "natural", pauseFor: 1000,
            }} />
          </p>
        </div>
      </div>
      <CanvasBoundary><Suspense fallback={null}><ComputersCanvas /></Suspense></CanvasBoundary>
      <div className="absolute bottom-10 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div animate={{ y: [0,24,0] }} transition={{ duration:1.5, repeat:Infinity, repeatType:"loop" }}
              className="w-3 h-3 rounded-full bg-secondary mb-1" />
          </div>
        </a>
      </div>
    </section>
  );
  export default Hero;