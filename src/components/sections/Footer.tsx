"use client";

import { MessageCircle, MapPin, Phone, Mail, Globe, Share2 } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: "var(--gray-50)", borderTop: "1px solid var(--gray-200)", padding: "80px 0 40px" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "60px", marginBottom: "60px" }}>
          <div>
            <h3 style={{ marginBottom: "20px", color: "var(--primary)" }}>Clínica Dental</h3>
            <p style={{ color: "var(--text-muted)", marginBottom: "30px", fontSize: "0.9rem" }}>
              Odontología de alta gama en Montevideo. Innovación y calidez para tu salud bucal.
            </p>
            <div style={{ display: "flex", gap: "15px" }}>
              <a href="#" style={{ color: "var(--primary)" }}><Globe size={24} /></a>
              <a href="#" style={{ color: "var(--primary)" }}><Share2 size={24} /></a>
            </div>
          </div>

          <div>
            <h4 style={{ marginBottom: "20px" }}>Contacto</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "15px", fontSize: "0.9rem" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-muted)" }}>
                <MapPin size={18} color="var(--primary)" /> Montevideo, Uruguay (Zona Centro/Pocitos)
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-muted)" }}>
                <Phone size={18} color="var(--primary)" /> +598 90 000 000
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-muted)" }}>
                <Mail size={18} color="var(--primary)" /> contacto@clinicadental.uy
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: "20px" }}>Horarios</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem", color: "var(--text-muted)" }}>
              <li>Lunes a Viernes: 09:00 - 20:00</li>
              <li>Sábados: 09:00 - 14:00</li>
              <li>Domingos: Cerrado</li>
            </ul>
          </div>
          
          <div style={{ borderRadius: "var(--radius)", overflow: "hidden", height: "200px", border: "1px solid var(--gray-200)" }}>
            {/* Placeholder for Google Maps - In real app, use Google Maps Embed API */}
            <div style={{ width: "100%", height: "100%", backgroundColor: "var(--gray-200)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: "0.8rem" }}>
              Mapa de Montevideo
            </div>
          </div>
        </div>

        <div style={{ textAlign: "center", paddingTop: "40px", borderTop: "1px solid var(--gray-200)", fontSize: "0.8rem", color: "var(--text-muted)" }}>
          <p>© {currentYear} Clínica Dental Montevideo. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
