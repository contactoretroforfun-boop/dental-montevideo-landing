"use client";

import { motion } from "framer-motion";
import React from "react";

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'> {
  variant?: "primary" | "secondary" | "whatsapp";
  children: React.ReactNode;
}

export const Button = ({ variant = "primary", children, className, ...props }: ButtonProps) => {
  const baseStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "14px 32px",
    borderRadius: "50px",
    fontWeight: "600",
    fontSize: "1rem",
    cursor: "pointer",
    transition: "all 0.3s ease",
    border: "none",
  };

  const variants = {
    primary: {
      backgroundColor: "var(--primary)",
      color: "var(--white)",
      boxShadow: "0 4px 14px 0 rgba(15, 76, 129, 0.39)",
    },
    secondary: {
      backgroundColor: "transparent",
      color: "var(--primary)",
      border: "1px solid var(--primary)",
    },
    whatsapp: {
      backgroundColor: "#25D366",
      color: "white",
      boxShadow: "0 4px 14px 0 rgba(37, 211, 102, 0.39)",
    },
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05, translateY: -2 }}
      whileTap={{ scale: 0.95 }}
      style={{ ...baseStyle, ...variants[variant] }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
};
