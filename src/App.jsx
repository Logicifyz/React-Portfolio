import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Technologies from "./components/Technologies";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { MotionConfig } from "framer-motion";

const App = () => {
  return (
    // Respect the visitor's OS "reduce motion" setting: transforms are skipped, fades kept
    <MotionConfig reducedMotion="user">
      {/* overflow-x-clip (not hidden) so the sticky navbar keeps working */}
      <div className="overflow-x-clip text-neutral-800 antialiased transition-colors duration-300 selection:bg-black selection:text-white dark:text-neutral-200 dark:selection:bg-white dark:selection:text-black">
        {/* Background: solid colour with a faint grid fading out from the top */}
        <div className="fixed top-0 -z-10 h-full w-full">
          <div className="relative h-full w-full bg-white transition-colors duration-300 dark:bg-black">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000f_1px,transparent_1px),linear-gradient(to_bottom,#0000000f_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] dark:bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)]" />
          </div>
        </div>
        <Navbar />
        <div className="container mx-auto px-8">
          <Hero />
          <About />
          <Technologies />
          <Experience />
          <Projects />
          <Contact />
        </div>
      </div>
    </MotionConfig>
  );
};

export default App;
