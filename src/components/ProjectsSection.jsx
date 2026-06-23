import { motion } from "framer-motion";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      style={{
        padding: "160px 8%",
        background: "#f5f5f7",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "80px",
        }}
      >
        <h2
          style={{
            fontSize: "72px",
            fontWeight: "700",
            letterSpacing: "-3px",
            color: "#1d1d1f",
            marginBottom: "20px",
          }}
        >
          Featured Projects
        </h2>

        <p
          style={{
            fontSize: "24px",
            color: "#6e6e73",
            maxWidth: "700px",
            margin: "0 auto",
            lineHeight: "1.6",
          }}
        >
          Products, platforms, and AI experiences designed
          to solve real-world problems.
        </p>
      </div>

      {/* Large Apple Card */}
      <motion.div
        whileHover={{
          scale: 1.01,
        }}
        transition={{ duration: 0.4 }}
        style={{
          background: "#ffffff",
          borderRadius: "40px",
          padding: "90px",
          textAlign: "center",
          boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
          marginBottom: "40px",
        }}
      >
        <h3
          style={{
            fontSize: "64px",
            marginBottom: "20px",
            color: "#1d1d1f",
          }}
        >
          Foundrly
        </h3>

        <p
          style={{
            fontSize: "28px",
            color: "#6e6e73",
            maxWidth: "800px",
            margin: "0 auto",
            lineHeight: "1.6",
          }}
        >
          AI-powered startup discovery platform helping
          founders, students, and innovators connect,
          learn, and build faster.
        </p>
      </motion.div>

      {/* Two Secondary Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "30px",
        }}
      >
        <motion.div
          whileHover={{ y: -8 }}
          className="lift"
          style={{
            background: "#ffffff",
            borderRadius: "32px",
            padding: "50px",
            minHeight: "280px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
          }}
        >
          <h3
            style={{
              fontSize: "36px",
              marginBottom: "20px",
            }}
          >
            AI Security Assistant
          </h3>

          <p
            style={{
              color: "#6e6e73",
              fontSize: "20px",
              lineHeight: "1.6",
            }}
          >
            LLM-powered security questionnaire automation
            and compliance intelligence platform.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -8 }}
          className="lift"
          style={{
            background: "#ffffff",
            borderRadius: "32px",
            padding: "50px",
            minHeight: "280px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
          }}
        >
          <h3
            style={{
              fontSize: "36px",
              marginBottom: "20px",
            }}
          >
            Portfolio Platform
          </h3>

          <p
            style={{
              color: "#6e6e73",
              fontSize: "20px",
              lineHeight: "1.6",
            }}
          >
            Premium Apple-inspired personal website built
            using React, Framer Motion, and modern UI
            principles.
          </p>
        </motion.div>
      </div>
    </section>
  );
}