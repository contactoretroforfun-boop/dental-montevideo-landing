"use client";

import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { Star, ShieldCheck, Users } from "lucide-react";
import Image from "next/image";

export const Hero = () => {
  return (
    <section style={{ padding: 0, position: "relative", minHeight: "90vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
      {/* Background with Overlay */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: -1 }}>
        <Image 
          src="/hero-clinic.png" 
          alt="Clínica Dental Moderna" 
          fill 
          style={{ objectFit: "cover" }}
          priority
        />
        <div style={{ 
          position: "absolute", 
          top: 0, 
          left: 0, 
          width: "100%", 
          height: "100%", 
          background: "linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0.2) 100%)" 
        }} />
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "600px" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px", color: "var(--primary)", fontWeight: "600", fontSize: "0.9rem" }}>
              <span className="glass" style={{ padding: "4px 12px", borderRadius: "20px" }}>🦷 Clínica Odontológica en Montevideo</span>
            </div>
            <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "24px" }}>
              La sonrisa que <span style={{ color: "var(--primary-light)" }}>merecés</span> empieza hoy.
            </h1>
            <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", marginBottom: "40px", lineHeight: "1.8" }}>
              Especialistas en estética dental, implantes y ortodoncia moderna. Tecnología de vanguardia y atención personalizada en el corazón de Montevideo.
            </p>

            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <Button onClick={() => window.open("https://wa.me/59800000000", "_blank")}>
                Agendá por WhatsApp
              </Button>
              <Button variant="secondary">
                Solicitar valoración
              </Button>
            </div>

            <div style={{ marginTop: "60px", display: "flex", gap: "30px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Star color="#FFD700" fill="#FFD700" size={20} />
                <span style={{ fontSize: "0.9rem", fontWeight: "600" }}>+1000 Pacientes Felices</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <ShieldCheck color="var(--primary)" size={20} />
                <span style={{ fontSize: "0.9rem", fontWeight: "600" }}>Garantía de Calidad</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Users color="var(--primary)" size={20} />
                <span style={{ fontSize: "0.9rem", fontWeight: "600" }}>Especialistas Certificados</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Card Detail */}
      <motion.div 
        className="glass animate-float hide-mobile"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        style={{ 
          position: "absolute", 
          right: "5%", 
          bottom: "10%", 
          padding: "24px", 
          borderRadius: "24px", 
          maxWidth: "300px",
        }}
      >
        <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "12px" }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            ✨
          </div>
          <div>
            <h4 style={{ fontSize: "1rem", margin: 0 }}>Resultados Reales</h4>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", margin: 0 }}>Transformaciones garantizadas</p>
          </div>
        </div>
        <div style={{ width: "100%", height: "150px", borderRadius: "12px", overflow: "hidden", position: "relative" }}>
           <Image src="/hero-smile.png" alt="Smile" fill style={{ objectFit: "cover" }} />
        </div>
      </motion.div>
    </section>
  );
};
