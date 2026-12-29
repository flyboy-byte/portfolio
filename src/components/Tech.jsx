import React, { useState, useEffect, Suspense } from "react";
import { BallCanvas } from "./canvas";
import CanvasBoundary from "./CanvasBoundary";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

const Tech = () => {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 768px)").matches);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const h = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  return (
    <div className={isMobile ? "grid grid-cols-4 gap-x-2 gap-y-5 justify-items-center" : "flex flex-row flex-wrap justify-center gap-10"}>
      {technologies.map(({ name, icon }) =>
        isMobile ? (
          <div key={name} className="flex flex-col items-center gap-2 w-16">
            {/* light disc like the desktop balls, so dark icons stay visible */}
            <span className="w-14 h-14 rounded-full bg-[#fff8eb] flex items-center justify-center">
              <img src={icon} alt={name} className="w-8 h-8 object-contain" />
            </span>
            <p className="text-white text-xs text-center leading-tight">{name}</p>
          </div>
        ) : (
          <div key={name} className="w-28 h-28">
            <CanvasBoundary fallback={<img src={icon} alt={name} className="w-full h-full p-6 object-contain" />}>
              <Suspense fallback={null}><BallCanvas icon={icon} /></Suspense>
            </CanvasBoundary>
          </div>
        )
      )}
    </div>
  );
};

export default SectionWrapper(Tech, "");
