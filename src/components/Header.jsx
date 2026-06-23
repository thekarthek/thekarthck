export default function Header() {
  return (
    <header
      style={{
        position: "fixed",
        top: "40px",
        left: 0,
        width: "100%",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          padding: "0 50px",
        }}
      >
        {/* Left */}
        <div
          style={{
            justifySelf: "start",
            fontSize: "18px",
            color: "#888",
            fontWeight: "500",
          }}
        >
          Karthek
        </div>

        {/* Center */}
        <div
          style={{
            fontSize: "30px",
            fontWeight: "800",
            letterSpacing: "-2px",
            color: "#111",
          }}
        >
        </div>

        {/* Right */}
        <div
          style={{
            justifySelf: "end",
          }}
        >
          <a
            href="#contact"
            style={{
              textDecoration: "none",
              color: "#111",
              fontWeight: "600",
              fontSize: "15px",
              padding: "10px 18px",
              borderRadius: "999px",
              border: "1px solid #ddd",
            }}
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}