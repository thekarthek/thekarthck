import { motion } from "framer-motion";

export default function SkillsSection() {
  const skills = [
    "Python",
    "React",
    "Next.js",
    "AI",
    "LLMs",
    "Node.js",
    "Docker",
    "AWS",
    "MongoDB",
    "TypeScript",
    "PostgreSQL",
    "Automation",
  ];

  return (
    <section
      style={{
        padding: "180px 8%",
        background: "#f5f5f7",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "100px",
        }}
      >
        <h2
          style={{
            fontSize: "80px",
            fontWeight: "700",
            letterSpacing: "-4px",
            color: "#1d1d1f",
          }}
        >
          Technology Stack
        </h2>

        <p
          style={{
            fontSize: "24px",
            color: "#6e6e73",
            marginTop: "20px",
          }}
        >
          Tools I use to build modern products.
        </p>
      </div>

      {/* 3D Floating Skills */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "25px",
          perspective: "1000px",
        }}
      >
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
              rotateX: -10,
              rotateY: 10,
              y: -10,
              scale: 1.08,
            }}
            transition={{
              delay: index * 0.05,
              duration: 0.4,
            }}
            style={{
              padding: "22px 40px",
              borderRadius: "24px",
              background: "#ffffff",
              boxShadow:
                "0 20px 40px rgba(0,0,0,0.08)",
              fontSize: "18px",
              fontWeight: "600",
              color: "#1d1d1f",
              cursor: "pointer",
            }}
          >
            {skill}
          </motion.div>
        ))}
      </div>

      {/* Waveform Style Widget */}
      <div
        style={{
          marginTop: "140px",
          background: "#ffffff",
          borderRadius: "40px",
          padding: "80px",
          boxShadow:
            "0 20px 60px rgba(0,0,0,0.08)",
        }}
      >
        <h3
          style={{
            fontSize: "48px",
            marginBottom: "20px",
            color: "#1d1d1f",
          }}
        >
          Current Focus
        </h3>

        <p
          style={{
            color: "#6e6e73",
            fontSize: "22px",
            marginBottom: "40px",
          }}
        >
          Exploring AI, Automation, Agent Systems,
          and Premium Product Experiences.
        </p>

        <div
          style={{
            display: "flex",
            gap: "8px",
            alignItems: "flex-end",
            height: "120px",
          }}
        >
          {[40, 80, 60, 100, 50, 120, 90, 70, 110].map(
            (h, i) => (
              <motion.div
                key={i}
                animate={{
                  height: [h, h + 30, h],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
                style={{
                  width: "18px",
                  height: `${h}px`,
                  background:
                    "linear-gradient(to top,#0071e3,#63b3ff)",
                  borderRadius: "20px",
                }}
              />
            )
          )}
        </div>
      </div>

      {/* Apple Widgets */}
      <div
        style={{
          marginTop: "50px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "25px",
        }}
      >
        <div
          style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "30px",
          }}
        >
          <h3>12+</h3>
          <p>Technologies</p>
        </div>

        <div
          style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "30px",
          }}
        >
          <h3>3+</h3>
          <p>Years Experience</p>
        </div>

        <div
          style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "30px",
          }}
        >
          <h3>AI</h3>
          <p>Focused Builder</p>
        </div>
      </div>
    </section>
  );
}