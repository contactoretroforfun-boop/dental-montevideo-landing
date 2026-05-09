"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export const BeforeAfter = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - rect.left) / rect.width) * 100;

    if (position >= 0 && position <= 100) {
      setSliderPosition(position);
    }
  };

  return (
    <section className="section-padding" style={{ backgroundColor: "var(--gray-50)" }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: "60px" }}>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "16px" }}>Resultados que transforman sonrisas</h2>
          <p style={{ color: "var(--text-muted)", maxWidth: "600px", margin: "0 auto" }}>
            Deslizá para ver el cambio real que podemos lograr en tu salud y estética dental.
          </p>
        </div>

        <div 
          ref={containerRef}
          onMouseMove={handleMove}
          onTouchMove={handleMove}
          style={{ 
            position: "relative", 
            width: "100%", 
            maxWidth: "800px", 
            aspectRatio: "16/9", 
            margin: "0 auto", 
            borderRadius: "var(--radius-lg)", 
            overflow: "hidden",
            cursor: "ew-resize",
            boxShadow: "var(--shadow-lg)"
          }}
        >
          {/* After Image */}
          <Image 
            src="/smile-after.png" 
            alt="Después" 
            fill 
            style={{ objectFit: "cover" }} 
          />

          {/* Before Image (Clipped) */}
          <div style={{ 
            position: "absolute", 
            top: 0, 
            left: 0, 
            width: "100%", 
            height: "100%", 
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` 
          }}>
            <Image 
              src="/smile-before.png" 
              alt="Antes" 
              fill 
              style={{ objectFit: "cover" }} 
            />
          </div>

          {/* Slider Line */}
          <div style={{ 
            position: "absolute", 
            top: 0, 
            bottom: 0, 
            left: `${sliderPosition}%`, 
            width: "2px", 
            backgroundColor: "white", 
            boxShadow: "0 0 10px rgba(0,0,0,0.3)",
            zIndex: 10
          }}>
            <div style={{ 
              position: "absolute", 
              top: "50%", 
              left: "50%", 
              transform: "translate(-50%, -50%)", 
              width: "40px", 
              height: "40px", 
              backgroundColor: "white", 
              borderRadius: "50%", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              boxShadow: "var(--shadow-md)"
            }}>
              <span style={{ color: "var(--primary)", fontWeight: "bold", fontSize: "1.2rem" }}>↔</span>
            </div>
          </div>

          {/* Labels */}
          <div className="glass" style={{ position: "absolute", bottom: "20px", left: "20px", padding: "4px 12px", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "600", zIndex: 11 }}>ANTES</div>
          <div className="glass" style={{ position: "absolute", bottom: "20px", right: "20px", padding: "4px 12px", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "600", zIndex: 11 }}>DESPUÉS</div>
        </div>
      </div>
    </section>
  );
};
