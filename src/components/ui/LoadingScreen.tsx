import { motion } from "framer-motion";

export const LoadingScreen = (): JSX.Element => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#010610] gap-8"
    >
      <div className="flex items-center justify-center gap-2 h-24">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              height: ["20%", "80%", "20%"],
              backgroundColor: ["#1ab4cc", "#ffffff", "#1ab4cc"],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.1,
            }}
            className="w-3 rounded-full bg-[#1ab4cc]"
            style={{ height: "40%" }}
          />
        ))}
      </div>
    </motion.div>
  );
};
