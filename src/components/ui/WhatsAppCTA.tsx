"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export const WhatsAppCTA = () => {
  return (
    <motion.a
      href="https://wa.me/59800000000" // Placeholder for Montevideo
      target="_blank"
      rel="noopener noreferrer"
      className="btn-whatsapp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
    >
      <MessageCircle size={24} />
      <span>Agendá por WhatsApp</span>
    </motion.a>
  );
};
