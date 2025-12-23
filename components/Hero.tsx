"use client";

import { FaPlane, FaTruck, FaShip, FaGlobe } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const floatAnimation = {
    y: [-10, 10, -10],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };
  return (
    <section id="home" className="relative pt-20 bg-gradient-to-br from-blue-50 via-white to-blue-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-gfcn-blue to-blue-400 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-blue-400 to-gfcn-blue rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-block"
            >
              <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-gfcn-blue to-blue-600 bg-clip-text text-transparent">
                GFCN
              </h1>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-700 tracking-wider">
                CONSULTING
              </h2>
              <motion.p
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-lg text-gray-600 italic mt-2 border-l-4 border-gfcn-blue pl-4"
              >
                Global Freight Cargo Network
              </motion.p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-700 leading-relaxed font-light"
            >
              Consultant indépendant en transport logistique, prestataire transit
              douane et services connexes
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-gray-600 text-lg"
            >
              <em className="font-semibold text-gfcn-blue">Votre satisfaction est notre mission</em>
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <motion.a
                href="#services"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-gfcn-blue to-blue-600 text-white rounded-xl hover:shadow-2xl transition-shadow duration-300 font-semibold relative overflow-hidden group"
              >
                <span className="relative z-10">Nos Services</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-gfcn-blue text-gfcn-blue rounded-xl hover:bg-gfcn-blue hover:text-white transition-all duration-300 font-semibold backdrop-blur-sm"
              >
                Contactez-nous
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-3 sm:gap-4 pt-8"
            >
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                className="text-center p-6 bg-white/70 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-gfcn-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <motion.p
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.8, type: "spring" }}
                  className="text-4xl font-bold bg-gradient-to-r from-gfcn-blue to-blue-600 bg-clip-text text-transparent"
                >
                  15+
                </motion.p>
                <p className="text-gray-600 font-medium">Années d&apos;expérience</p>
              </motion.div>
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                className="text-center p-6 bg-white/70 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-gfcn-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <motion.p
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: "spring" }}
                  className="text-4xl font-bold bg-gradient-to-r from-gfcn-blue to-blue-600 bg-clip-text text-transparent"
                >
                  100%
                </motion.p>
                <p className="text-gray-600 font-medium">Satisfaction client</p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Content - Icons Grid */}
          <motion.div variants={itemVariants} className="relative">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {[
                { icon: FaPlane, label: "Fret Aérien", delay: 0.2 },
                { icon: FaShip, label: "Fret Maritime", delay: 0.3 },
                { icon: FaTruck, label: "Fret Terrestre", delay: 0.4 },
                { icon: FaGlobe, label: "International", delay: 0.5 },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{
                    delay: item.delay,
                    duration: 0.6,
                    type: "spring",
                    stiffness: 100,
                  }}
                  whileHover={{
                    y: -10,
                    scale: 1.05,
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.3 },
                  }}
                  className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 text-center border border-white/30 relative overflow-hidden group"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-gfcn-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <motion.div
                    animate={floatAnimation}
                    className="relative z-10"
                  >
                    <item.icon className="text-6xl text-gfcn-blue mx-auto mb-4 drop-shadow-lg" />
                  </motion.div>
                  <p className="font-semibold text-gray-700 relative z-10">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Decorative Elements */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-br from-gfcn-blue to-blue-500 rounded-full blur-3xl"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Wave Separator */}
      <div className="relative h-16 bg-white">
        <svg
          className="absolute top-0 w-full h-16"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <path
            fill="#F0F9FF"
            d="M0,50 C240,100 480,0 720,50 C960,100 1200,0 1440,50 L1440,0 L0,0 Z"
          />
        </svg>
      </div>
    </section>
  );
}
