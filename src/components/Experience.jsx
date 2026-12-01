import { EXPERIENCES } from "../constants";
import { drawLine, fadeUp, inView, scaleIn, stagger } from "../constants/motion";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <div className="border-b border-neutral-200 dark:border-neutral-100 pb-4">
      <motion.h2 variants={fadeUp} {...inView} className="my-20 text-center text-4xl">
        Experience
      </motion.h2>
      <div>
        {EXPERIENCES.map((experience, index) => {
          const isLast = index === EXPERIENCES.length - 1;
          return (
            <motion.div
              key={index}
              variants={stagger(0.1)}
              {...inView}
              className="flex flex-wrap lg:justify-center"
            >
              {/* Desktop: date sits left of the rail, right-aligned so it hugs the dot */}
              <motion.p
                variants={fadeUp}
                className="hidden text-sm text-neutral-500 dark:text-neutral-400 lg:block lg:w-1/4 lg:pr-8 lg:pt-0.5 lg:text-right"
              >
                {experience.year}
              </motion.p>

              {/* Timeline rail: dot at the head of each entry, line running on to the next */}
              <div className="relative w-full max-w-xl pb-12 pl-8 lg:w-3/4">
                {!isLast && (
                  <motion.span
                    variants={drawLine}
                    className="absolute left-0 top-2 -bottom-2 w-px origin-top bg-sky-600/40"
                  />
                )}
                <motion.span
                  variants={scaleIn}
                  className="absolute -left-[5px] top-1.5 h-[11px] w-[11px] rounded-full bg-sky-600 ring-4 ring-sky-600/20"
                />

                {/* Mobile: date sits inside the entry, beside the dot */}
                <motion.p variants={fadeUp} className="mb-1 text-sm text-neutral-500 dark:text-neutral-400 lg:hidden">
                  {experience.year}
                </motion.p>
                <motion.h3 variants={fadeUp} className="mb-2 font-semibold">
                  {experience.role} -{" "}
                  <span className="text-sm text-sky-700 dark:text-sky-800"> {experience.company}</span>
                </motion.h3>
                <motion.p variants={fadeUp} className="mb-4 text-neutral-600 dark:text-neutral-300">
                  {experience.description}
                </motion.p>
                <motion.div variants={stagger(0.04)} className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech, index) => (
                    <motion.span
                      key={index}
                      variants={fadeUp}
                      className="whitespace-nowrap rounded bg-neutral-900/5 px-2 py-1 text-sm font-medium text-sky-700 dark:bg-neutral-100/10 dark:text-sky-600"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Experience;
