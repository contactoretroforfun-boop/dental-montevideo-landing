"use client";

import { motion } from "framer-motion";
import { Button } from "../ui/Button";

export const Emotional = () => {
  return (
    <section className="section-padding" style={{ position: "relative", overflow: "hidden" }}>
      <div className="container">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "60px" }}>
          <div style={{ flex: "1 1 400px" }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 style={{ fontSize: "2.5rem", marginBottom: "24px" }}>Tu sonrisa cambia cómo te ve el mundo</h2>
              <p style={{ fontSize: "1.1rem", color: "var(--text-muted)", marginBottom: "30px" }}>
                ¿Sabías que tu sonrisa es lo primero que las personas notan en vos? No se trata solo de dientes blancos, se trata de la confianza que transmitís al hablar, reír y expresarte.
              </p>
              <p style={{ fontSize: "1.1rem", color: "var(--text-muted)", marginBottom: "40px" }}>
                En nuestra clínica en Montevideo, nos especializamos en transformar no solo sonrisas, sino vidas. Recuperá tu seguridad y dejá que tu mejor versión brille.
              </p>
              <Button onClick={() => window.open("https://wa.me/59800000000", "_blank")}>
                Quiero mi transformación
              </Button>
            </motion.div>
          </div>
          
          <div style={{ flex: "1 1 400px", position: "relative" }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              style={{ 
                background: "linear-gradient(135deg, var(--accent) 0%, var(--secondary) 100%)",
                borderRadius: "var(--radius-lg)",
                padding: "40px",
                boxShadow: "var(--shadow-lg)",
                minHeight: "300px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                textAlign: "center"
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "20px" }}>😊</div>
              <h3 style={{ color: "var(--primary)", fontSize: "1.5rem", marginBottom: "15px" }}>Efecto Confianza</h3>
              <p style={{ color: "var(--primary)", opacity: 0.8 }}>
                El 90% de nuestros pacientes reportan un aumento inmediato en su autoestima tras finalizar su tratamiento de estética dental.
              </p>
            </motion.div>
            
            {/* Background elements */}
            <div style={{ 
              position: "absolute", 
              top: "-20px", 
              right: "-20px", 
              width: "100px", 
              height: "100px", 
              borderRadius: "50%", 
              backgroundColor: "rgba(64, 224, 208, 0.2)",
              zIndex: -1 
            }} />
          </div>
        </div>
      </div>
    </section>
  );
};
