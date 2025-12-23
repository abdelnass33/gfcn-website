"use client";

import {
  FaFacebook,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-0 right-0 w-96 h-96 bg-gfcn-blue rounded-full blur-3xl"
      />
      
      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h3
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold mb-4"
            >
              <span className="bg-gradient-to-r from-gfcn-blue to-blue-400 bg-clip-text text-transparent">GFCN</span>{" "}
              <span className="text-white">CONSULTING</span>
            </motion.h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Global Freight Cargo Network - Consultant indépendant en transport
              logistique
            </p>
            <p className="text-sm text-gray-400 italic">
              Votre satisfaction est notre mission
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-gfcn-blue">Liens rapides</h4>
            <ul className="space-y-2">
              {["Accueil", "Services", "À propos", "Avis", "FAQ", "Contact"].map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.a
                    href={`#${item.toLowerCase().replace("à ", "").replace("accueil", "home")}`}
                    whileHover={{ x: 5, color: "#0EA5E9" }}
                    className="text-gray-300 hover:text-gfcn-blue transition-all duration-200 inline-block"
                  >
                    {item}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-gfcn-blue">Contact</h4>
            <ul className="space-y-3">
              <motion.li
                whileHover={{ x: 5 }}
                className="flex items-center space-x-2 cursor-pointer"
              >
                <FaMapMarkerAlt className="text-gfcn-blue flex-shrink-0" />
                <span className="text-gray-300">Yantala 1, Niamey - Niger</span>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="flex items-center space-x-2">
                <FaPhone className="text-gfcn-blue flex-shrink-0" />
                <a
                  href="tel:0022799702269"
                  className="text-gray-300 hover:text-gfcn-blue transition-colors"
                >
                  00227 99702269
                </a>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} className="flex items-center space-x-2">
                <FaEnvelope className="text-gfcn-blue flex-shrink-0" />
                <a
                  href="mailto:diop.issoufou@gmail.com"
                  className="text-gray-300 hover:text-gfcn-blue transition-colors"
                >
                  diop.issoufou@gmail.com
                </a>
              </motion.li>
            </ul>
          </motion.div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-gray-700 pt-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} GFCN Consulting. Tous droits réservés. | N°RCCM:
              NE-NIM-01-2022-A10-03113 / NIF 91051/P
            </p>
            <div className="flex space-x-4">
              {[
                { icon: FaFacebook, href: "#" },
                { icon: FaLinkedin, href: "#" },
                { icon: FaTwitter, href: "#" },
                { icon: FaInstagram, href: "#" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring" }}
                  whileHover={{
                    scale: 1.2,
                    rotate: 360,
                    backgroundColor: "#0EA5E9",
                  }}
                  className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gfcn-blue transition-all duration-300"
                >
                  <social.icon />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
