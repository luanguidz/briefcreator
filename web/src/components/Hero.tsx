import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section style={{ padding: "6rem 0" }}>
      <div className="container" style={{ display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", alignItems: "center" }}>
        <div>
          <span style={{ background: "rgba(37,99,235,0.15)", color: "#1d4ed8", padding: "0.5rem 1rem", borderRadius: "999px", fontWeight: 600 }}>
            SaaS para times criativos
          </span>
          <h1 style={{ fontSize: "3rem", marginTop: "1.5rem", marginBottom: "1rem", lineHeight: 1.1 }}>
            Crie briefings perfeitos em minutos com IA
          </h1>
          <p style={{ color: "#475569", fontSize: "1.1rem", maxWidth: "34rem" }}>
            Centralize o onboarding de clientes, gere insights estratégicos e entregue briefings acionáveis para campanhas que performam.
          </p>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link to="/register" className="btn">
              Comece agora
            </Link>
            <a
              href="#demonstacao"
              style={{ padding: "0.75rem 1.5rem", borderRadius: "999px", border: "1px solid #2563eb", color: "#1d4ed8", fontWeight: 600 }}
            >
              Ver demonstração
            </a>
          </div>
        </div>
        <div className="card" style={{ background: "linear-gradient(135deg, #eff6ff, #fdf4ff)", border: "none" }}>
          <h3 style={{ marginBottom: "1rem" }}>Fluxo automatizado</h3>
          <ol style={{ color: "#475569", display: "grid", gap: "1rem", paddingLeft: "1.25rem" }}>
            <li>
              Capture informações-chave do cliente com formulários inteligentes.
            </li>
            <li>
              Gere briefings completos com IA treinada para marketing e produto.
            </li>
            <li>
              Compartilhe, itere e aprove com seu time em um só lugar.
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Hero;
