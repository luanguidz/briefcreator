import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="section" id="inicio">
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="badge">
              <span role="img" aria-hidden="true">
                ⚡️
              </span>
              Novo fluxo de discovery 3x mais rápido
            </span>
            <h1 className="headline">Crie briefings impecáveis em minutos com IA</h1>
            <p className="subheadline">
              Centralize informações de clientes, receba insights estratégicos e entregue briefings acionáveis que aceleram campanhas,
              produtos e lançamentos.
            </p>
            <div style={{ marginTop: "2.25rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Link to="/register" className="btn">
                Comece gratuitamente
              </Link>
              <a href="#workflow" className="outline-btn">
                Ver como funciona
              </a>
            </div>
            <ul className="hero-bullets" style={{ marginTop: "2.5rem" }}>
              <li>
                <span>1</span>
                Questionários adaptativos para cada tipo de projeto.
              </li>
              <li>
                <span>2</span>
                Geração de briefing com IA treinada para marketing, produto e branding.
              </li>
              <li>
                <span>3</span>
                Aprovações colaborativas com trilha de comentários e versões.
              </li>
            </ul>
            <p style={{ color: "#64748b", marginTop: "2rem", fontSize: "0.9rem" }}>
              14 dias gratuitos — sem necessidade de cartão.
            </p>
          </div>
          <div className="hero-visual">
            <div className="hero-visual__card">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <strong style={{ fontSize: "1.1rem" }}>Briefing · Campanha Q4</strong>
                  <p style={{ color: "#475569", margin: "0.35rem 0 0" }}>Status: aguardando aprovação do cliente</p>
                </div>
                <span style={{ fontWeight: 600, color: "#2563eb" }}>92% pronto</span>
              </div>
              <div className="surface" style={{ padding: "1.5rem" }}>
                <p style={{ margin: 0, color: "#0f172a", fontWeight: 600 }}>Objetivo principal</p>
                <p style={{ margin: "0.5rem 0 0", color: "#475569" }}>
                  Aumentar em 25% as conversões do funil de trial para assinatura no período de Black Friday.
                </p>
              </div>
              <div className="surface" style={{ padding: "1.5rem" }}>
                <p style={{ margin: 0, color: "#0f172a", fontWeight: 600 }}>Audiência</p>
                <p style={{ margin: "0.5rem 0 0", color: "#475569" }}>
                  Leads do CRM com intenção de compra alta, perfil SaaS B2B mid-market e ticket médio R$ 2.500/mês.
                </p>
              </div>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                {[
                  "Insights de persona",
                  "Jornada sugerida",
                  "Mensagem chave",
                  "KPIs recomendados"
                ].map((item) => (
                  <span
                    key={item}
                    className="pill"
                    style={{
                      borderColor: "rgba(37, 99, 235, 0.25)",
                      color: "#1d4ed8",
                      background: "rgba(59, 130, 246, 0.08)"
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
