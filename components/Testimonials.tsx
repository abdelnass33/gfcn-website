"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Amadou Diallo",
      role: "Directeur Commercial",
      company: "Import Export Sarl",
      image: "👨‍💼",
      rating: 5,
      text: "GFCN Consulting a transformé notre logistique internationale. Service impeccable, fiable et très professionnel. Je recommande vivement !",
    },
    {
      name: "Fatouma Ibrahim",
      role: "Responsable Achats",
      company: "Tech Solutions Niger",
      image: "👩‍💼",
      rating: 5,
      text: "Une expertise remarquable en dédouanement. Grâce à GFCN, nos délais de livraison ont été réduits de 40%. Excellent travail !",
    },
    {
      name: "Moussa Oumarou",
      role: "Gérant",
      company: "Construction Plus",
      image: "👨‍💼",
      rating: 5,
      text: "Service door-to-door exceptionnel. L'équipe est réactive, les prix compétitifs et la qualité au rendez-vous. Merci GFCN !",
    },
    {
      name: "Aïssata Souley",
      role: "DG",
      company: "Pharma Distribution",
      image: "👩‍💼",
      rating: 5,
      text: "Plus de 15 ans d'expérience se ressentent dans chaque prestation. Un partenaire de confiance pour notre transport pharmaceutique.",
    },
    {
      name: "Ibrahim Mahamadou",
      role: "Directeur Logistique",
      company: "AgriCom International",
      image: "👨‍💼",
      rating: 5,
      text: "GFCN nous a aidé à optimiser nos coûts de transport de 25%. Leur réseau international est vraiment impressionnant !",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50 relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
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
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-4"
          >
            Avis de nos{" "}
            <span className="bg-gradient-to-r from-gfcn-blue to-blue-600 bg-clip-text text-transparent">
              Clients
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
            Découvrez ce que nos clients disent de nos services
          </motion.p>
        </motion.div>

        {/* Testimonials Slider */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 relative overflow-hidden border border-white/50"
              >
                {/* Quote Icon */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="absolute top-6 right-6 text-gfcn-blue/10"
                >
                  <FaQuoteLeft size={80} />
                </motion.div>

                <div className="relative z-10">
                  {/* Rating */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex justify-center mb-6 space-x-1"
                  >
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.4 + i * 0.1, type: "spring" }}
                      >
                        <FaStar className="text-yellow-400 text-2xl" />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Testimonial Text */}
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-xl md:text-2xl text-gray-700 text-center mb-8 leading-relaxed italic"
                  >
                    "{testimonials[currentIndex].text}"
                  </motion.p>

                  {/* Author Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col items-center"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-20 h-20 bg-gradient-to-br from-gfcn-blue to-blue-600 rounded-full flex items-center justify-center text-4xl mb-4 shadow-lg"
                    >
                      {testimonials[currentIndex].image}
                    </motion.div>
                    <h4 className="text-xl font-bold text-gray-900">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-gfcn-blue font-semibold">
                      {testimonials[currentIndex].role}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {testimonials[currentIndex].company}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-center items-center space-x-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevSlide}
                className="bg-white/80 backdrop-blur-md p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 border border-white/50 hover:bg-gfcn-blue hover:text-white"
              >
                <FaChevronLeft size={24} />
              </motion.button>

              {/* Dots Indicator */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.2 }}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "w-8 bg-gfcn-blue"
                        : "w-3 bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextSlide}
                className="bg-white/80 backdrop-blur-md p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 border border-white/50 hover:bg-gfcn-blue hover:text-white"
              >
                <FaChevronRight size={24} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 max-w-4xl mx-auto"
        >
          {[
            { value: "500+", label: "Clients Satisfaits" },
            { value: "15+", label: "Ans d'Expérience" },
            { value: "50+", label: "Pays Desservis" },
            { value: "100%", label: "Satisfaction" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, rotate: -180 }}
              animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
              transition={{ delay: 0.9 + index * 0.1, type: "spring" }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg text-center border border-white/50"
            >
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gfcn-blue to-blue-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </p>
              <p className="text-gray-600 text-sm md:text-base font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
