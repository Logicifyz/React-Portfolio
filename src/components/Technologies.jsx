import {
  SiPython,
  SiJavascript,
  SiOpenjdk,
  SiNodedotjs,
  SiDotnet,
  SiSap,
  SiMysql,
  SiPostgresql,
  SiDocker,
  SiKubernetes,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { VscAzureDevops } from "react-icons/vsc";
import { motion } from "framer-motion";
import { fadeUp, inView, scaleIn, stagger } from "../constants/motion";

// Grouped loosely: languages → backend → data → devops
const TECHNOLOGIES = [
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "Java", Icon: SiOpenjdk, color: "#E76F00" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "C#", Icon: TbBrandCSharp, color: "#9B4F96" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: ".NET", Icon: SiDotnet, color: "#7B5FE0" },
  { name: "SAP CAP", Icon: SiSap, color: "#0FAAFF" },
  { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { name: "Docker", Icon: SiDocker, color: "#2496ED" },
  { name: "Kubernetes", Icon: SiKubernetes, color: "#326CE5" },
  { name: "Azure DevOps", Icon: VscAzureDevops, color: "#0078D7" },
];

const Technologies = () => {
  return (
    <div className="border-b border-neutral-200 pb-24 dark:border-neutral-800">
      <motion.h2 variants={fadeUp} {...inView} className="my-20 text-center text-4xl">
        Technologies
      </motion.h2>
      <motion.div
        variants={stagger(0.06)}
        {...inView}
        className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2 sm:gap-4"
      >
        {TECHNOLOGIES.map(({ name, Icon, color }) => (
          <motion.div
            key={name}
            variants={scaleIn}
            whileHover={{ y: -6 }}
            title={name}
            style={{ "--brand": color }}
            className="flex aspect-square w-24 flex-col items-center justify-center gap-2 rounded-2xl border-4 border-neutral-200 px-1.5 py-3 transition-colors duration-300 hover:border-[var(--brand)] dark:border-neutral-800 dark:hover:border-[var(--brand)] sm:w-28 sm:px-2 sm:py-4"
          >
            <Icon className="text-4xl text-[var(--brand)] sm:text-5xl" aria-hidden="true" />
            <span className="whitespace-nowrap text-center text-[11px] text-neutral-500 dark:text-neutral-400 sm:text-xs">{name}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Technologies;
