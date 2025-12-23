"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FaClipboardList,
  FaShippingFast,
  FaFileInvoiceDollar,
  FaCheckCircle,
} from "react-icons/fa";

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const steps = [
    {
      icon: FaClipboardList,
      title: "1. Demande de devis",
      description:
        "Contactez-nous avec les détails de votre envoi. Nous vous fournissons un devis gratuit et personnalisé dans les 24h.",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: FaFileInvoiceDollar,
      title: "2. Validation & Préparation",
      description:
        "Après validation du devis, nous organisons l'enlèvement de vos marchandises et préparons tous les documents nécessaires.",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: FaShippingFast,
      title: "3. Transport & Suivi",
      description:
        "Votre envoi est pris en charge par notre réseau de partenaires. Vous recevez des mises à jour en temps réel sur le statut.",
      color: "from-pink-500 to-pink-600",
    },
    {
      icon: FaCheckCircle,
      title: "4. Livraison",
      description:
        "Une fois le dédouanement effectué, nous livrons votre colis à l'adresse indiquée. Signature et confirmation de réception.",
      color: "from-green-500 to-green-600",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gfcn-blue rounded-full blur-3xl"
      />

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
            className="text-5xl md:text-6xl font-bold mb-4"
          >
            Comment{" "}
            <span className="bg-gradient-to-r from-gfcn-blue to-blue-400 bg-clip-text text-transparent">
              ça marche
            </span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "100px" } : { width: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-gfcn-blue to-blue-400 mx-auto mb-6 rounded-full"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-gray-300 max-w-2xl mx-auto font-light"
          >
            Un processus simple et transparent en 4 étapes
          </motion.p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="relative"
            >
              {/* Connecting Line (hidden on mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-gfcn-blue to-transparent -translate-x-1/2 z-0">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
                    className="h-full bg-gradient-to-r from-gfcn-blue to-blue-400 origin-left"
                  />
                </div>
              )}

              <div className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-white/20 hover:border-gfcn-blue/50 transition-all duration-300 h-full relative z-10">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`bg-gradient-to-br ${step.color} w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 shadow-lg mx-auto lg:mx-0`}
                >
                  <step.icon className="text-3xl sm:text-4xl text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-center lg:text-left">
                  {step.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base text-center lg:text-left">
                  {step.description}
                </p>

                {/* Number Badge */}
                <div className="absolute -top-4 -right-4 bg-gradient-to-br from-gfcn-blue to-blue-600 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-lg sm:text-xl shadow-lg">
                  {index + 1}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center mt-16"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-10 py-4 bg-gradient-to-r from-gfcn-blue to-blue-600 text-white rounded-xl font-bold hover:shadow-2xl transition-all duration-200"
          >
            Commencer maintenant
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
