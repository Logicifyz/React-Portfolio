import { PROJECTS } from "../constants";
import { fadeUp, inView, scaleIn, stagger } from "../constants/motion";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <div className="border-b border-neutral-900 pb-4">
      <motion.h2 variants={fadeUp} {...inView} className="my-20 text-center text-4xl">
        Projects
      </motion.h2>
      <div>
        {PROJECTS.map((project, index) => (
          <motion.div
            key={index}
            variants={stagger(0.1)}
            {...inView}
            className="mb-8 flex flex-wrap lg:justify-center"
          >
            <motion.div variants={scaleIn} className="w-1/4">
              <div className="mb-6 overflow-hidden rounded">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  width={250}
                  height={250}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="select-none"
                  draggable={false}
                />
              </div>
            </motion.div>
            <div className="w-full max-w-xl lg:w-3/4">
              <motion.h6 variants={fadeUp} className="mb-2 font-semibold">
                {project.title}
              </motion.h6>
              <motion.p variants={fadeUp} className="mb-4 text-neutral-400">
                {project.description}
              </motion.p>
              {project.highlights && (
                <motion.ul variants={stagger(0.08)} className="mb-4 space-y-2">
                  {project.highlights.map((point, index) => (
                    <motion.li
                      key={index}
                      variants={fadeUp}
                      className="flex gap-3 text-sm text-neutral-400"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" />
                      {point}
                    </motion.li>
                  ))}
                </motion.ul>
              )}
              <motion.div variants={stagger(0.04)} className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <motion.span
                    key={index}
                    variants={fadeUp}
                    className="whitespace-nowrap rounded bg-neutral-200 bg-opacity-20 px-2 py-1 text-sm font-medium text-sky-600"
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
