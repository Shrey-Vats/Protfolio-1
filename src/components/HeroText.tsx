import { FlipWords } from "./FlipWord";
import { motion } from "motion/react";

function HeroText() {
  const words = ["Secure", "Mordern", "Scaleable"];
  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="z-10 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text">
      {/* Desktop View*/}
      <div className=" flex-col md:flex hidden c-space">
        <motion.h1
          className="text-4xl font-medium"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 1 }}
        >
          {" "}
          Hi I'm Shrey
        </motion.h1>
        <div className="flex flex-col items-start">
          <motion.p
            className="text-5xl font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 1.2 }}
          >
            A Developer <br /> Dedicated to Crafting
          </motion.p>
          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 1.5 }}
          >
            <FlipWords
              words={words}
              className="font-black text-8xl text-white"
            />
          </motion.div>
          <motion.p
            className="text-4xl font-medium text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 1.8 }}
          >
            Web Solutions
          </motion.p>
        </div>
      </div>

      {/* Mobile View */}
      <div className="flex flex-col md:hidden space-y-6">
        <motion.p
          className="text-4xl font-medium"
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 1 }}
        >
          Hi I'm Shrey
        </motion.p>
        <div className="">
          <motion.p
            className="text-5xl font-black text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 1.2 }}
          >
            Building
          </motion.p>
          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 1.5 }}
          >
            <FlipWords
              words={words}
              className="text-7xl font-bold text-white"
            />
          </motion.div>
          <motion.p
            className="text-4xl font-black text-neutral-300"
            variants={variants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 1.8 }}
          >
            Web Solutions
          </motion.p>
        </div>
      </div>
    </div>
  );
}

export default HeroText;
