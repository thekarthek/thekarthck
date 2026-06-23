export default function BentoGrid() {
  return (
    <section
      style={{
        padding: "100px 10%",
      }}
    >
      <h2
        style={{
          fontSize: "48px",
          marginBottom: "40px",
        }}
      >
        Highlights
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            minHeight: "300px",
            borderRadius: "30px",
            padding: "30px",
          }}
        >
          <h3>Foundrly</h3>
          <p>AI-powered startup discovery platform.</p>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            minHeight: "300px",
            borderRadius: "30px",
            padding: "30px",
          }}
        >
          <h3>AI Products</h3>
          <p>Building AI-powered applications and agents.</p>
        </div>
      </div>
    </section>
  );
}