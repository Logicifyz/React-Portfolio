import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiBriefcase } from "react-icons/fi";
import { PROJECTS } from "../constants";
import { fadeUp, inView, scaleIn, stagger } from "../constants/motion";

const Projects = () => {
  return (
    <section id="projects" className="border-b border-neutral-200 pb-4 dark:border-neutral-900">
      <motion.h2 variants={fadeUp} {...inView} className="my-20 text-center text-4xl">
        Projects
      </motion.h2>
      <div>
        {PROJECTS.map((project) => (
          <motion.article
            key={project.title}
            variants={stagger(0.1)}
            {...inView}
            className="mb-12 flex flex-wrap lg:justify-center"
          >
            {/* Thumbnail: one consistent 16:9 frame; image cropped to fill it */}
            <motion.div variants={scaleIn} className="mb-6 w-full max-w-md lg:w-1/4 lg:pr-6">
              <div className="aspect-video overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800">
                <motion.img
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  loading="lazy"
                  decoding="async"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="h-full w-full select-none object-cover"
                  draggable={false}
                />
              </div>
            </motion.div>

            <div className="w-full max-w-xl lg:w-3/4">
              <motion.h3 variants={fadeUp} className="mb-2 font-semibold">
                {project.title}
              </motion.h3>

              {(project.code || project.builtAt) && (
                <motion.div variants={fadeUp} className="mb-3 flex flex-wrap items-center gap-2">
                  {project.code && (
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} source code on GitHub (opens in new tab)`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1 text-xs font-medium transition-colors hover:border-sky-600 hover:text-sky-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-neutral-700"
                    >
                      <FaGithub aria-hidden="true" />
                      Code
                    </a>
                  )}
                  {project.builtAt && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-700 dark:text-neutral-400">
                      <FiBriefcase aria-hidden="true" />
                      Built at {project.builtAt}
                    </span>
                  )}
                </motion.div>
              )}

              <motion.p variants={fadeUp} className="mb-4 text-neutral-600 dark:text-neutral-400">
                {project.description}
              </motion.p>
              {project.highlights && (
                <motion.ul variants={stagger(0.08)} className="mb-4 space-y-2">
                  {project.highlights.map((point) => (
                    <motion.li
                      key={point}
                      variants={fadeUp}
                      className="flex gap-3 text-sm text-neutral-600 dark:text-neutral-400"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
                      {point}
                    </motion.li>
                  ))}
                </motion.ul>
              )}
              <motion.ul
                variants={stagger(0.04)}
                className="flex flex-wrap gap-2"
                aria-label="Technologies used"
              >
                {project.technologies.map((tech) => (
                  <motion.li
                    key={tech}
                    variants={fadeUp}
                    className="whitespace-nowrap rounded bg-neutral-900/5 px-2 py-1 text-sm font-medium text-sky-700 dark:bg-neutral-200/20 dark:text-sky-600"
                  >
                    {tech}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
