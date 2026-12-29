import React, { useState, useEffect } from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const useMobile = () => {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setM(mq.matches);
    const h = e => setM(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);
  return m;
};

const ProjectCard = ({ name, description, tags, image, source_code_link }) => {
  const isMobile = useMobile();
  return (
  <motion.div variants={fadeIn("up", "spring")}>
    <a href={source_code_link} target="_blank" rel="noopener noreferrer">
    <Tilt
      options={{ max: isMobile ? 0 : 45, scale: 1, speed: 450 }}
      className="bg-tertiary p-4 sm:p-5 rounded-2xl sm:w-[360px] w-full cursor-pointer"
    >
      <div className="relative w-full aspect-[8/5] sm:aspect-auto sm:h-[200px]">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-contain rounded-2xl bg-[#1d1836]"
        />
        <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
          <div className="black-gradient w-10 h-10 rounded-full flex justify-center items-center">
            <img src={github} alt="github" className="w-1/2 h-1/2 object-contain" />
          </div>
        </div>
      </div>
      <div className="mt-3 sm:mt-5">
        <h3 className="text-white font-bold text-[20px] sm:text-[24px]">{name}</h3>
        <p className="mt-2 text-secondary text-[14px]">{description}</p>
      </div>
      <div className="mt-3 sm:mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <p key={t.name} className={`text-[14px] ${t.color}`}>
            #{t.name}
          </p>
        ))}
      </div>
    </Tilt>
    </a>
  </motion.div>
  );
};

const Works = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>What I have built</p>
      <h2 className={styles.sectionHeadText}>Projects</h2>
    </motion.div>
    <div className="w-full flex">
      <motion.p
        variants={fadeIn("", "", 0.1)}
        className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        Apps, firmware and hardware designs I build to solve real problems.
      </motion.p>
    </div>
    <div className="mt-6 sm:mt-12 flex flex-wrap justify-center gap-4 sm:gap-7">
      {projects.map((p, i) => (
        <ProjectCard key={`proj-${i}`} {...p} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Works, "projects");
