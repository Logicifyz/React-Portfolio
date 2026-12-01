import aboutImg from "../assets/AboutPic3.jpg";
import { ABOUT_TEXT } from "../constants";
import { fadeUp, inView, slideIn } from "../constants/motion";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="border-b border-neutral-200 dark:border-neutral-900 pb-4">
      <motion.h2 variants={fadeUp} {...inView} className="my-20 text-center text-4xl">
        About Me
      </motion.h2>
      <div className="flex flex-wrap">
        <div className="w-full lg:w-1/2 lg:p-8">
          <motion.div
            variants={slideIn("left")}
            {...inView}
            className="flex items-center justify-center"
          >
            <div className="w-[550px] h-[600px] overflow-hidden rounded-xl">
              <img
                className="w-full h-full object-cover pointer-events-none select-none"
                src={aboutImg}
                alt="Asher Wee"
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>
        </div>

        <motion.div variants={fadeUp} {...inView} className="w-full lg:w-1/2">
          <div className="flex justify-center lg:justify-start my-20 flex-col">
            <p className="max-w-xl py-6">{ABOUT_TEXT}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
