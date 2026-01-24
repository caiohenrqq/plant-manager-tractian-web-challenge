export default function NotFound() {
    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                background: "#f8fafc",
                color: "#1e293b",
            }}
        >
            <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>404</h1>
            <p style={{ fontSize: "1.25rem", marginBottom: "2rem" }}>
                Oops! The page you are looking for does not exist.
            </p>
            <a
                href="/"
                style={{
                    color: "#2563eb",
                    textDecoration: "underline",
                    fontWeight: 500,
                }}
            >
                Go back home
            </a>
        </div>
    );
}
