import { CONTACT } from "../constants";
import { fadeUp, inView, stagger } from "../constants/motion";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="border-b border-neutral-900 pb-20">
      <motion.h2
        variants={fadeUp}
        {...inView}
        className="my-10 text-center font-medium text-4xl"
      >
        Contact Me
      </motion.h2>
      <motion.div
        variants={stagger(0.15)}
        {...inView}
        className="text-center tracking-tighter"
      >
        <motion.p variants={fadeUp} className="my-4">
          {CONTACT.phoneNo}
        </motion.p>
        <motion.a variants={fadeUp} href="#" className="inline-block border-b">
          {CONTACT.email}
        </motion.a>
      </motion.div>
    </div>
  );
};

export default Contact;
