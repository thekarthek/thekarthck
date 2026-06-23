import { motion } from "framer-motion";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      style={{
        padding: "180px 8%",
        background: "#f5f5f7",
      }}
    >
      {/* Heading */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "100px",
        }}
      >
        <h2
          style={{
            fontSize: "80px",
            fontWeight: "800",
            letterSpacing: "-4px",
            color: "#1d1d1f",
            marginBottom: "20px",
          }}
        >
          Experience
        </h2>

        <p
          style={{
            fontSize: "24px",
            color: "#6e6e73",
          }}
        >
          Building products, systems and space technologies.
        </p>
      </div>

      {/* Apple */}
      <motion.div
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.4 }}
        style={{
          background: "#ffffff",
          borderRadius: "40px",
          padding: "80px",
          marginBottom: "40px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
        }}
      >
        <div
          style={{
            color: "#0071e3",
            fontWeight: "700",
            marginBottom: "15px",
          }}
        >
          Feb 2024 – May 2025
        </div>

        <h3
          style={{
            fontSize: "64px",
            marginBottom: "10px",
            color: "#1d1d1f",
          }}
        >
          Apple
        </h3>

        <p
          style={{
            fontSize: "28px",
            color: "#6e6e73",
            marginBottom: "30px",
          }}
        >
          Ads Developer
        </p>

        <ul
          style={{
            fontSize: "20px",
            lineHeight: "1.9",
            color: "#86868b",
          }}
        >
          <li>
            Optimized ETL pipelines processing 500M+ daily ad events.
          </li>
          <li>
            Reduced data processing latency by 22%.
          </li>
          <li>
            Built AI-powered QA systems for anomaly detection.
          </li>
          <li>
            Improved issue identification speed by 3×.
          </li>
          <li>
            Maintained 95% automated test coverage.
          </li>
        </ul>
      </motion.div>

      {/* ISRO */}
      <motion.div
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.4 }}
        style={{
          background: "#ffffff",
          borderRadius: "40px",
          padding: "80px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
        }}
      >
        <div
          style={{
            color: "#ff6b35",
            fontWeight: "700",
            marginBottom: "15px",
          }}
        >
          Nov 2025 – Apr 2026
        </div>

        <h3
          style={{
            fontSize: "64px",
            marginBottom: "10px",
            color: "#1d1d1f",
          }}
        >
          ISRO
        </h3>

        <p
          style={{
            fontSize: "28px",
            color: "#6e6e73",
            marginBottom: "30px",
          }}
        >
          Satellite Imagery Testing Intern
        </p>

        <ul
          style={{
            fontSize: "20px",
            lineHeight: "1.9",
            color: "#86868b",
          }}
        >
          <li>
            Developed automated validation pipelines for multispectral satellite imagery.
          </li>
          <li>
            Reduced manual inspection effort by 40%.
          </li>
          <li>
            Built preprocessing workflows using Python, OpenCV, GDAL and QGIS.
          </li>
          <li>
            Performed calibration, atmospheric correction and cloud masking.
          </li>
          <li>
            Identified and documented 15+ critical defects in imagery outputs.
          </li>
        </ul>
      </motion.div>

      {/* Metrics */}
      <div
        style={{
          marginTop: "80px",
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "25px",
        }}
      >
        <div
          style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "30px",
            textAlign: "center",
          }}
        >
          <h3 style={{ fontSize: "42px" }}>500M+</h3>
          <p>Events Processed</p>
        </div>

        <div
          style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "30px",
            textAlign: "center",
          }}
        >
          <h3 style={{ fontSize: "42px" }}>95%</h3>
          <p>Test Coverage</p>
        </div>

        <div
          style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "30px",
            textAlign: "center",
          }}
        >
          <h3 style={{ fontSize: "42px" }}>40%</h3>
          <p>Time Reduced</p>
        </div>

        <div
          style={{
            background: "#fff",
            padding: "40px",
            borderRadius: "30px",
            textAlign: "center",
          }}
        >
          <h3 style={{ fontSize: "42px" }}>15+</h3>
          <p>Critical Defects</p>
        </div>
      </div>
    </section>
  );
}