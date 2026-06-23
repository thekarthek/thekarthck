export default function Layout({ children }) {
  return (
    <main
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "#f5f5f7",
        overflow: "hidden",
      }}
    >
      {children}
    </main>
  );
}