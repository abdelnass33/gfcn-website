"use client";

import {
  FaPlane,
  FaShip,
  FaTruck,
  FaFileAlt,
  FaBoxes,
  FaHandshake,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };
  const services = [
    {
      icon: FaPlane,
      title: "Fret Aérien",
      description:
        "Transport rapide et sécurisé de vos marchandises par voie aérienne, national et international.",
    },
    {
      icon: FaShip,
      title: "Fret Maritime",
      description:
        "Solutions de transport maritime pour tous types de cargaisons avec suivi complet.",
    },
    {
      icon: FaTruck,
      title: "Fret Terrestre",
      description:
        "Livraison fiable par voie terrestre avec notre réseau de partenaires qualifiés.",
    },
    {
      icon: FaFileAlt,
      title: "Prestations Transit/Douane",
      description:
        "Assistance complète pour vos démarches de transit et dédouanement.",
    },
    {
      icon: FaBoxes,
      title: "Manutention / Livraison Door to Door",
      description:
        "Service complet de porte à porte incluant manutention et livraison.",
    },
    {
      icon: FaHandshake,
      title: "Prestations Connexes",
      description:
        "Déménagement, relocation et autres services logistiques personnalisés.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white via-blue-50/30 to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            y: [0, -50, 0],
            x: [0, 30, 0],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 right-0 w-96 h-96 bg-gfcn-blue rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ scale: 0.5 }}
            animate={isInView ? { scale: 1 } : { scale: 0.5 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-4"
          >
            Nos <span className="bg-gradient-to-r from-gfcn-blue to-blue-600 bg-clip-text text-transparent">Services</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "100px" } : { width: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-gfcn-blue to-blue-600 mx-auto mb-6 rounded-full"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl text-gray-600 max-w-2xl mx-auto font-light"
          >
            Transport fret cargo tout simplement
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -10,
                scale: 1.03,
                transition: { duration: 0.3 },
              }}
              className="group relative bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden"
            >
              {/* Gradient Overlay on Hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-gfcn-blue/10 via-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              
              {/* Animated Background Circle */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.5, opacity: 0.1 }}
                transition={{ duration: 0.4 }}
                className="absolute -top-10 -right-10 w-40 h-40 bg-gfcn-blue rounded-full"
              />

              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="relative bg-gradient-to-br from-gfcn-blue to-blue-600 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 shadow-lg"
              >
                <service.icon className="text-2xl sm:text-3xl text-white" />
              </motion.div>
              
              <h3 className="relative text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-gfcn-blue transition-colors duration-300">
                {service.title}
              </h3>
              <p className="relative text-sm sm:text-base text-gray-600 leading-relaxed">
                {service.description}
              </p>
              
              {/* Bottom accent line */}
              <motion.div
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-gfcn-blue to-blue-600"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 text-center relative overflow-hidden rounded-3xl"
        >
          <motion.div
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              backgroundSize: "200% 200%",
            }}
            className="bg-gradient-to-r from-slate-800 via-gray-800 to-slate-900 p-12 text-white relative"
          >
            {/* Animated circles */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.1, 0.2],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute top-0 left-0 w-64 h-64 bg-slate-600 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute bottom-0 right-0 w-64 h-64 bg-slate-700 rounded-full blur-3xl"
            />

            <div className="relative z-10">
              <motion.h3
                initial={{ y: 20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{ delay: 0.8 }}
                className="text-3xl md:text-4xl font-black mb-4 tracking-tight"
                style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
              >
                Demandez à votre <span className="text-gray-300">CONSULTANT SPECIALIST</span>
              </motion.h3>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{ delay: 1 }}
                className="text-xl md:text-2xl mb-8 font-semibold text-gray-300"
                style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
              >
                et un <span className="text-white">RESEAU</span> en <span className="text-white">ONE CLICK</span> prend en charge
              </motion.p>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block px-10 py-4 bg-white text-slate-900 rounded-xl font-black text-lg hover:bg-gray-100 transition-all duration-200 shadow-2xl hover:shadow-3xl"
                style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
              >
                Demander un devis
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
