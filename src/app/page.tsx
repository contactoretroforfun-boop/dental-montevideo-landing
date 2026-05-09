"use client";

import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Emotional } from "@/components/sections/Emotional";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main>
      {/* Reading progress bar */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          backgroundColor: "var(--secondary)",
          transformOrigin: "0%",
          zIndex: 2000,
          scaleX
        }}
      />

      <Hero />
      <Features />
      <BeforeAfter />
      <Emotional />
      <Services />
      <Testimonials />
      <FAQ />
      
      {/* Final CTA Section */}
      <section className="section-padding text-center" style={{ backgroundColor: "var(--gray-50)" }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ fontSize: "3rem", marginBottom: "24px" }}>¿Listo para tu nueva sonrisa?</h2>
            <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", marginBottom: "40px", maxWidth: "700px", margin: "0 auto" }}>
              Hablá con nuestro equipo y agendá tu valoración por WhatsApp hoy mismo. Estamos en Montevideo para cuidarte.
            </p>
            <WhatsAppCTA />
          </motion.div>
        </div>
      </section>

      <Footer />
      
      {/* Global WhatsApp sticky button is already in WhatsAppCTA but we can place it here too if needed. 
          Actually, let's make sure it's always visible after scroll. */}
    </main>
  );
}
