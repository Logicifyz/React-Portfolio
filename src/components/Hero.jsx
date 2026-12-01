import { HERO_CONTENT } from "../constants";
import { fadeUp, scaleIn, stagger } from "../constants/motion";
import profilePic from "../assets/ProfilePicture.jpg";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <div className="border-b border-neutral-200 dark:border-neutral-900 pb-4 lg:mb-35">
      <motion.div
        variants={stagger(0.2)}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap"
      >
        <div className="w-full lg:w-1/2">
          <div className="flex flex-col items-center lg:items-start">
            <motion.h1
              variants={fadeUp}
              className="pb-16 text-6xl font-extralight tracking-tight lg:mt-16 lg:text-8xl"
            >
              Asher Wee
            </motion.h1>
            <motion.span
              variants={fadeUp}
              className="bg-gradient-to-r from-pink-500 via-slate-500 to-purple-600 dark:from-pink-300 dark:to-purple-500 bg-clip-text text-2xl tracking-tight text-transparent min-[375px]:text-3xl sm:text-4xl"
            >
              Software Engineer · AI
            </motion.span>
            <motion.p
              variants={fadeUp}
              className="my-2 max-w-xl py-6 font-light tracking-tighter"
            >
              {HERO_CONTENT}
            </motion.p>
          </div>
        </div>
        <div className="w-full lg:w-1/2 lg:p-8">
          <div className="flex">
            <motion.img
              height={550}
              width={550}
              variants={scaleIn}
              className="pointer-events-none select-none object-cover aspect-square overflow-hidden rounded-xl"
              src={profilePic}
              alt="Portrait of Asher Wee"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
