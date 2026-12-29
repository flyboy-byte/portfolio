import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { contributions } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const total = contributions.reduce((sum, c) => sum + c.count, 0);
const searchUrl = (q) =>
  `https://github.com/search?type=pullrequests&q=${encodeURIComponent(`author:flyboy-byte is:pr is:merged ${q}`)}`;

const Contributions = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Open source</p>
      <h2 className="text-white font-black text-[28px] sm:text-[36px]">{total} merged pull requests</h2>
    </motion.div>
    <motion.ul variants={fadeIn("up", "tween", 0.1, 0.6)} className="mt-6 max-w-3xl list-none bg-tertiary rounded-2xl px-5 py-2">
      {contributions.map((c) => (
        <li key={c.name} className="border-b border-white/10 last:border-none">
          <a href={searchUrl(c.query)} target="_blank" rel="noopener noreferrer"
            className="flex items-baseline justify-between gap-4 py-3 hover:text-accent text-white">
            <span className="min-w-0 break-words font-medium">
              {c.name}
              {c.detail && <span className="block sm:inline sm:ml-3 text-secondary text-[13px] font-normal">{c.detail}</span>}
            </span>
            <span className="font-mono text-accent">{c.count}</span>
          </a>
        </li>
      ))}
    </motion.ul>
  </>
);

export default SectionWrapper(Contributions, "contributions");
