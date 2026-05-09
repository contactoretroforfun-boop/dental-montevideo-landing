"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "¿Cuánto cuestan los implantes dentales en Montevideo?",
    answer: "El precio de los implantes varía según la complejidad del caso y los materiales utilizados. Ofrecemos una valoración inicial sin costo para darte un presupuesto exacto y planes de financiación a tu medida."
  },
  {
    question: "¿Qué tipos de ortodoncia ofrecen?",
    answer: "Contamos con ortodoncia tradicional, estética e Invisalign (ortodoncia invisible). Evaluamos tu caso para recomendarte la opción que mejor se adapte a tus necesidades y ritmo de vida."
  },
  {
    question: "¿El blanqueamiento dental daña el esmalte?",
    answer: "No, nuestros tratamientos de blanqueamiento profesional utilizan tecnología láser que protege el esmalte. Se realiza bajo supervisión médica para garantizar seguridad y evitar la sensibilidad."
  },
  {
    question: "¿Dónde están ubicados?",
    answer: "Nuestra clínica se encuentra en una zona céntrica de Montevideo, con fácil acceso y estacionamiento para pacientes. Al agendar por WhatsApp te enviamos la ubicación exacta."
  },
  {
    question: "¿Cómo puedo agendar una consulta?",
    answer: "Es muy fácil, podés hacer clic en el botón de WhatsApp que ves en pantalla y nuestro equipo te responderá de inmediato para coordinar un día y horario que te quede bien."
  }
];

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ borderBottom: "1px solid var(--gray-200)", marginBottom: "10px" }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          width: "100%", 
          padding: "20px 0", 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center", 
          background: "none", 
          border: "none", 
          textAlign: "left", 
          cursor: "pointer",
          fontWeight: "600",
          fontSize: "1.1rem",
          color: "var(--primary)"
        }}
      >
        {question}
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown size={20} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: "hidden" }}
          >
            <p style={{ paddingBottom: "20px", color: "var(--text-muted)", lineHeight: "1.6" }}>
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQ = () => {
  return (
    <section className="section-padding" id="faq">
      <div className="container" style={{ maxWidth: "800px" }}>
        <div className="text-center" style={{ marginBottom: "60px" }}>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "16px" }}>Preguntas Frecuentes</h2>
          <p style={{ color: "var(--text-muted)" }}>
            Todo lo que necesitás saber antes de empezar tu tratamiento.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};
