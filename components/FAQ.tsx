"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Quels types de transport proposez-vous ?",
      answer: "Nous proposons tous les modes de transport : aérien, maritime et terrestre. Que ce soit pour du fret express ou de grandes cargaisons, nous avons la solution adaptée à vos besoins.",
    },
    {
      question: "Combien de temps prend le dédouanement ?",
      answer: "Le délai de dédouanement varie selon la nature de la marchandise et le pays d'origine, mais généralement entre 2 à 5 jours ouvrables. Notre expertise nous permet d'accélérer ce processus au maximum.",
    },
    {
      question: "Proposez-vous un service porte à porte ?",
      answer: "Oui, absolument ! Notre service door-to-door inclut l'enlèvement à votre entrepôt, le transport international, le dédouanement et la livraison finale à l'adresse de votre choix.",
    },
    {
      question: "Comment suivre mon envoi ?",
      answer: "Une fois votre envoi confié à nos services, nous vous fournissons un numéro de suivi. Vous recevrez des mises à jour régulières par email et SMS sur l'avancement de votre colis.",
    },
    {
      question: "Quels sont vos délais de livraison ?",
      answer: "Les délais varient selon le mode de transport : 3-7 jours pour l'aérien express, 20-45 jours pour le maritime, et 7-15 jours pour le terrestre en Afrique de l'Ouest. Nous nous engageons sur des délais précis selon votre destination.",
    },
    {
      question: "Assurez-vous les marchandises ?",
      answer: "Oui, nous proposons une assurance complète pour vos marchandises. Nous travaillons avec des assureurs internationaux pour garantir la sécurité de vos biens tout au long du transport.",
    },
    {
      question: "Comment obtenir un devis ?",
      answer: "Contactez-nous via le formulaire sur notre site, par téléphone au 00227 99702269 ou par email à diop.issoufou@gmail.com. Nous vous fournirons un devis détaillé dans les 24h.",
    },
    {
      question: "Travaillez-vous avec des entreprises de toutes tailles ?",
      answer: "Oui ! Du particulier à la grande entreprise, nous adaptons nos services à tous les volumes. Notre réseau international nous permet de gérer aussi bien un colis qu'un conteneur complet.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        animate={{
          x: [-100, 100, -100],
          opacity: [0.03, 0.08, 0.03],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-0 right-0 w-96 h-96 bg-gfcn-blue rounded-full blur-3xl"
      />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="inline-block mb-4"
          >
            <FaQuestionCircle className="text-6xl text-gfcn-blue mx-auto" />
          </motion.div>
          <motion.h2
            initial={{ scale: 0.5 }}
            animate={isInView ? { scale: 1 } : { scale: 0.5 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-4"
          >
            Questions{" "}
            <span className="bg-gradient-to-r from-gfcn-blue to-blue-600 bg-clip-text text-transparent">
              Fréquentes
            </span>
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
            className="text-xl text-gray-600 max-w-2xl mx-auto font-light"
          >
            Trouvez rapidement les réponses à vos questions
          </motion.p>
        </motion.div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/50 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 sm:px-8 py-5 sm:py-6 flex justify-between items-center text-left hover:bg-blue-50/50 transition-colors duration-200"
                >
                  <span className="text-base sm:text-lg font-bold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <FaChevronDown className="text-gfcn-blue text-xl" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-8 pb-5 sm:pb-6 text-gray-600 leading-relaxed">
                        <motion.p
                          initial={{ y: -10 }}
                          animate={{ y: 0 }}
                          className="text-sm sm:text-base"
                        >
                          {faq.answer}
                        </motion.p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4 text-lg">Vous ne trouvez pas la réponse à votre question ?</p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-gfcn-blue to-blue-600 text-white rounded-xl font-bold hover:shadow-2xl transition-all duration-200"
          >
            Contactez-nous
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
