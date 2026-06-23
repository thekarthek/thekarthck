import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        background: "#f5f5f7",
        padding: "0 24px",
      }}
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          color: "#6e6e73",
          fontSize: "22px",
          marginBottom: "16px",
        }}
      >
        Software Engineer • AI Builder
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          fontSize: "clamp(64px,10vw,140px)",
          fontWeight: "700",
          letterSpacing: "-6px",
          color: "#1d1d1f",
          margin: 0,
        }}
      >
        Karthek
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{
          maxWidth: "700px",
          marginTop: "24px",
          color: "#6e6e73",
          fontSize: "28px",
          lineHeight: "1.5",
        }}
      >
        Building AI products, premium web experiences,
        and next-generation software.
      </motion.p>
    </section>
  );
}