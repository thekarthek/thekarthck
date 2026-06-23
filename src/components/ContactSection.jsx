export default function ContactSection() {
  return (
    <section
      id="contact"
      style={{
        padding: "160px 8%",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "40px",
          padding: "80px",
          backdropFilter: "blur(20px)",
        }}
      >
        <div
          style={{
            maxWidth: "700px",
          }}
        >
          <span
            style={{
              color: "#86868b",
              fontSize: "14px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            Get In Touch
          </span>

          <h2
            style={{
              fontSize: "clamp(4rem,9vw,7rem)",
              lineHeight: "0.9",
              letterSpacing: "-0.07em",
              marginTop: "24px",
              marginBottom: "24px",
              fontWeight: 700,
            }}
          >
            Ready for
            <br />
            the next idea.
          </h2>

          <p
            style={{
              fontSize: "22px",
              lineHeight: "1.7",
              color: "#8a8a8a",
              marginBottom: "50px",
            }}
          >
            Whether it's software engineering, AI,
            startups, research, or collaboration —
            I'm always interested in ambitious work.
          </p>

          <a
            href="mailto:your-email@gmail.com"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              textDecoration: "none",
              color: "#fff",
              fontSize: "18px",
              fontWeight: "600",
            }}
          >
            your-email@gmail.com
            <span>→</span>
          </a>
        </div>

        <div
          style={{
            marginTop: "80px",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "24px",
          }}
        >
          {[
            {
              title: "GitHub",
              value: "github.com/thekarthek",
              link: "https://github.com/thekarthek",
            },
            {
              title: "LinkedIn",
              value: "linkedin.com/in/thekarthek",
              link: "https://linkedin.com/in/thekarthek",
            },
            {
              title: "Twitter",
              value: "x.com/thekarthek",
              link: "https://x.com/thekarthek",
            },
            {
              title: "Instagram",
              value: "@thekarthek",
              link: "https://instagram.com/thekarthek",
            },
          ].map((item) => (
            <a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              style={{
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <div
                style={{
                  padding: "24px",
                  borderRadius: "24px",
                  background:
                    "rgba(255,255,255,0.02)",
                  border:
                    "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  style={{
                    color: "#86868b",
                    fontSize: "13px",
                    marginBottom: "10px",
                  }}
                >
                  {item.title}
                </div>

                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: "500",
                  }}
                >
                  {item.value}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}