"use client";

import { motion } from "framer-motion";
import { CircleCheck } from "lucide-react";

const services = [
  {
    title: "Implantes Dentales",
    description: "Recuperá la funcionalidad y estética de tu boca con implantes de alta calidad.",
    features: ["Cirugía guiada", "Materiales biocompatibles", "Resultados duraderos"]
  },
  {
    title: "Ortodoncia Moderna",
    description: "Alineá tus dientes con las técnicas más avanzadas, incluyendo brackets invisibles.",
    features: ["Ortodoncia invisible", "Menos tiempo de tratamiento", "Para todas las edades"]
  },
  {
    title: "Estética Dental",
    description: "Diseñamos tu sonrisa ideal mediante carillas y retoques estéticos personalizados.",
    features: ["Carillas de porcelana", "Diseño digital de sonrisa", "Armonía facial"]
  },
  {
    title: "Blanqueamiento",
    description: "Devolvele el brillo natural a tus dientes en una sola sesión profesional.",
    features: ["Tecnología láser", "Sin sensibilidad", "Resultados inmediatos"]
  },
  {
    title: "Limpieza Dental Profunda",
    description: "Mantené tu salud bucal con limpiezas profesionales que previenen enfermedades.",
    features: ["Ultrasonido", "Eliminación de manchas", "Prevención de caries"]
  }
];

export const Services = () => {
  return (
    <section className="section-padding" id="servicios">
      <div className="container">
        <div className="text-center" style={{ marginBottom: "60px" }}>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "16px" }}>Nuestros Servicios</h2>
          <p style={{ color: "var(--text-muted)", maxWidth: "600px", margin: "0 auto" }}>
            Ofrecemos soluciones integrales para que luzcas la sonrisa que siempre soñaste.
          </p>
        </div>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
          gap: "30px" 
        }}>
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="glass"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              style={{ 
                padding: "30px", 
                borderRadius: "var(--radius)", 
                border: "1px solid var(--gray-200)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
              }}
            >
              <div>
                <h3 style={{ marginBottom: "15px", color: "var(--primary)" }}>{service.title}</h3>
                <p style={{ color: "var(--text-muted)", marginBottom: "20px", fontSize: "0.95rem" }}>{service.description}</p>
                <ul style={{ listStyle: "none", padding: 0, marginBottom: "25px" }}>
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", fontSize: "0.85rem", color: "var(--text)" }}>
                      <CircleCheck size={16} color="var(--secondary)" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <button 
                onClick={() => window.open("https://wa.me/59800000000", "_blank")}
                style={{ 
                  background: "transparent", 
                  border: "none", 
                  color: "var(--primary)", 
                  fontWeight: "600", 
                  cursor: "pointer", 
                  textAlign: "left",
                  fontSize: "0.9rem"
                }}
              >
                Consultar por este servicio →
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
