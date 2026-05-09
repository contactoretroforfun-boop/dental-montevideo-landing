"use client";

import { motion } from "framer-motion";
import { Cpu, UserCheck, Award, Sparkles } from "lucide-react";

const features = [
  {
    icon: <Cpu size={32} />,
    title: "Tecnología de Punta",
    description: "Equipamiento de última generación para diagnósticos precisos y tratamientos indoloros."
  },
  {
    icon: <UserCheck size={32} />,
    title: "Atención Personalizada",
    description: "No sos un número más. Diseñamos un plan de tratamiento exclusivo para tu sonrisa."
  },
  {
    icon: <Award size={32} />,
    title: "Especialistas Uruguayos",
    description: "Profesionales certificados con amplia trayectoria en estética e implantes dentales."
  },
  {
    icon: <Sparkles size={32} />,
    title: "Resultados Naturales",
    description: "Buscamos la armonía facial perfecta, logrando resultados que se ven y sienten reales."
  }
];

export const Features = () => {
  return (
    <section className="section-padding" id="confianza">
      <div className="container">
        <div className="text-center" style={{ marginBottom: "60px" }}>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "16px" }}>¿Por qué elegirnos?</h2>
          <p style={{ color: "var(--text-muted)", maxWidth: "600px", margin: "0 auto" }}>
            Combinamos excelencia médica con un ambiente diseñado para tu tranquilidad.
          </p>
        </div>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
          gap: "30px" 
        }}>
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="glass-dark"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              style={{ 
                padding: "40px", 
                borderRadius: "var(--radius-lg)", 
                textAlign: "center" 
              }}
            >
              <div style={{ 
                color: "var(--secondary)", 
                marginBottom: "20px",
                display: "inline-block",
                padding: "15px",
                borderRadius: "50%",
                background: "rgba(64, 224, 208, 0.1)"
              }}>
                {feature.icon}
              </div>
              <h3 style={{ marginBottom: "15px", fontSize: "1.25rem" }}>{feature.title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
