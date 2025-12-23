"use client";

import { FaCheckCircle, FaAward, FaUsers, FaShieldAlt } from "react-icons/fa";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const featureVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };
  const features = [
    {
      icon: FaAward,
      title: "Plus de 15 ans d'expérience",
      description:
        "Expertise acquise dans l'une des tops mondiaux des entreprises de transport international",
    },
    {
      icon: FaUsers,
      title: "Réseau International",
      description:
        "Partenaires professionnels qualifiés et expérimentés partout dans le monde",
    },
    {
      icon: FaShieldAlt,
      title: "Sécurité et Fiabilité",
      description:
        "Service de qualité garantissant la sécurité de vos expéditions",
    },
    {
      icon: FaCheckCircle,
      title: "Solutions Sur Mesure",
      description:
        "Approche personnalisée pour optimiser vos processus logistiques",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 via-blue-50/50 to-gray-50 relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360],
          opacity: [0.03, 0.08, 0.03],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-gfcn-blue to-blue-500 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              À propos de{" "}
              <span className="bg-gradient-to-r from-gfcn-blue to-blue-600 bg-clip-text text-transparent">
                GFCN Consulting
              </span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: "80px" } : { width: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-gfcn-blue to-blue-600 mb-6 rounded-full"
            />
            <motion.div
              variants={containerVariants}
              className="space-y-4 text-gray-700 leading-relaxed"
            >
              <motion.p variants={itemVariants}>
                <strong>GFCN Consulting : Global Freight Cargo Network</strong> est
                un consultant indépendant spécialisé dans le transport de fret et de
                colis express, tant au niveau national qu&apos;international.
              </motion.p>
              <motion.p variants={itemVariants}>
                Nous offrons également des services de déménagement et relocation,
                de manutention et livraison, ainsi que de l&apos;assistance en
                transit dédouanement.
              </motion.p>
              <motion.p variants={itemVariants}>
                Grâce à un réseau local et international de partenaires
                professionnels qualifiés et expérimentés, nous sommes en mesure de
                négocier et faciliter le transport de vos biens et marchandises de
                l&apos;aéroport à l&apos;aéroport ou de porte à porte.
              </motion.p>
              <motion.p variants={itemVariants}>
                En tant que consultant indépendant avec plus de 15 ans
                d&apos;expérience dans l&apos;une des tops mondiaux des entreprises
                de transport international de colis express et de fret cargo, nous
                mettons notre expertise à votre service pour assurer la sécurité et
                la fiabilité de vos expéditions.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.8 }}
              className="mt-8 p-6 bg-white/70 backdrop-blur-md border-l-4 border-gfcn-blue rounded-xl shadow-lg relative overflow-hidden"
            >
              <motion.div
                animate={{
                  x: [-100, 500],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
                className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-transparent via-gfcn-blue/20 to-transparent"
              />
              <p className="text-gray-800 italic relative z-10">
                <strong className="text-gfcn-blue">Notre engagement :</strong> Un service de qualité, fiable et
                sécurisé, afin de vous permettre de mener à bien vos activités en
                toute sérénité.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Content - Features */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={featureVariants}
                whileHover={{ x: 10, scale: 1.02 }}
                className="bg-white/80 backdrop-blur-md p-5 sm:p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-start space-x-3 sm:space-x-4 border border-white/50 relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-gfcn-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="bg-gradient-to-br from-gfcn-blue to-blue-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg relative z-10"
                >
                  <feature.icon className="text-2xl text-white" />
                </motion.div>
                <div className="relative z-10">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-gfcn-blue transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 30 }}
          transition={{ delay: 1, duration: 0.8, type: "spring" }}
          className="mt-16 text-center"
        >
          <motion.div
            whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            className="inline-block bg-white/90 backdrop-blur-md px-10 py-6 rounded-full shadow-2xl border border-gfcn-blue/20 relative overflow-hidden"
          >
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-gfcn-blue/10 to-transparent"
            />
            <p className="text-2xl font-semibold text-gray-800 relative z-10">
              <span className="bg-gradient-to-r from-gfcn-blue to-blue-600 bg-clip-text text-transparent">Votre satisfaction</span> est notre
              mission
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
