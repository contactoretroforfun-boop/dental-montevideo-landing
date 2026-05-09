"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Martín G.",
    text: "Excelente atención de todo el equipo. Me hice un tratamiento de implantes y la verdad que ni sentí dolor. Muy profesionales, los recomiendo totalmente acá en Montevideo.",
    location: "Pocitos"
  },
  {
    name: "Lucía B.",
    text: "Buscaba un cambio estético para mi casamiento y el blanqueamiento láser fue increíble. Quedó súper natural y me sentí re cómoda durante todo el proceso. ¡Gracias!",
    location: "Carrasco"
  },
  {
    name: "Jorge S.",
    text: "La mejor tecnología dental que vi en Uruguay. Me explicaron todo con detalle y el plan de pagos fue muy flexible. Muy conforme con el resultado de mi ortodoncia.",
    location: "Centro"
  }
];

export const Testimonials = () => {
  return (
    <section className="section-padding" style={{ backgroundColor: "var(--primary)", color: "var(--white)" }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: "60px" }}>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "16px", color: "white" }}>Lo que dicen nuestros pacientes</h2>
          <p style={{ color: "rgba(255,255,255,0.7)", maxWidth: "600px", margin: "0 auto" }}>
            Cientos de personas ya transformaron su sonrisa con nosotros.
          </p>
        </div>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
          gap: "30px" 
        }}>
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              style={{ 
                background: "rgba(255,255,255,0.05)", 
                padding: "40px", 
                borderRadius: "var(--radius-lg)",
                border: "1px solid rgba(255,255,255,0.1)",
                position: "relative"
              }}
            >
              <Quote size={40} style={{ position: "absolute", top: "20px", right: "20px", opacity: 0.1 }} />
              <p style={{ fontSize: "1.1rem", fontStyle: "italic", marginBottom: "30px", lineHeight: "1.8" }}>
                "{t.text}"
              </p>
              <div>
                <h4 style={{ color: "var(--secondary)", margin: 0 }}>{t.name}</h4>
                <p style={{ fontSize: "0.8rem", opacity: 0.7, margin: 0 }}>{t.location}, Montevideo</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
