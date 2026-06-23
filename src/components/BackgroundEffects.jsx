export default function BackgroundEffects() {
  return (
    <>
      <div
        style={{
          position: "fixed",
          top: "-200px",
          left: "-200px",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "rgba(0,113,227,0.15)",
          filter: "blur(120px)",
          zIndex: -1,
        }}
      />

      <div
        style={{
          position: "fixed",
          bottom: "-200px",
          right: "-200px",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "rgba(255,0,128,0.15)",
          filter: "blur(120px)",
          zIndex: -1,
        }}
      />
    </>
  );
}