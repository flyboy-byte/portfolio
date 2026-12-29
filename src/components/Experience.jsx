import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => (
  <VerticalTimelineElement
    contentStyle={{
      background: "#1d1836",
      color: "#fff",
    }}
    contentArrowStyle={{ borderRight: "7px solid #232631" }}
    date={experience.date}
    iconStyle={{ background: experience.iconBg }}
    icon={
      <div className="flex justify-center items-center w-full h-full">
        <img
          src={experience.icon}
          alt={experience.company_name}
          className="w-[60%] h-[60%] object-contain"
        />
      </div>
    }
  >
    <div>
      <h3 className="text-white text-[20px] sm:text-[24px] font-bold">{experience.title}</h3>
      <p className="text-secondary text-[16px] font-semibold" style={{ margin: 0 }}>
        {experience.company_name}
      </p>
    </div>

    {experience.badges && (
      <ul className="mt-5 grid grid-cols-2 gap-2 list-none">
        {experience.badges.map(({ code, name }) => (
          <li key={code} className="rounded-lg border border-[#915EFF]/40 bg-primary/60 px-3 py-2">
            <span className="block font-mono text-accent text-[18px] leading-tight">{code}</span>
            <span className="block text-white-100 text-[12px] leading-snug">{name}</span>
          </li>
        ))}
      </ul>
    )}

    <ul className="mt-5 list-disc ml-5 space-y-2">
      {experience.points?.map((point, index) => (
        <li
          key={`experience-point-${index}`}
          className="text-white-100 text-[14px] pl-1 sm:tracking-wider"
        >
          {point}
        </li>
      ))}
    </ul>
  </VerticalTimelineElement>
);

const Experience = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} sm:text-center`}>
        What I have done so far
      </p>
      <h2 className={`${styles.sectionHeadText} sm:text-center`}>Work Experience</h2>
    </motion.div>

    <div className="mt-6 sm:mt-20 flex flex-col">
      <VerticalTimeline>
        {experiences.map((experience, index) => (
          <ExperienceCard key={`experience-${index}`} experience={experience} />
        ))}
      </VerticalTimeline>
    </div>
  </>
);

export default SectionWrapper(Experience, "work");
