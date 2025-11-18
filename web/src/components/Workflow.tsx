const steps = [
  {
    title: "Coleta guiada",
    description: "Envie formulários dinâmicos para clientes e stakeholders e receba respostas estruturadas automaticamente.",
    tip: "Questionários são adaptados ao tipo de projeto (campanha, produto, branding ou UX)."
  },
  {
    title: "Briefing com IA",
    description: "Nosso motor de IA transforma dados brutos em um briefing completo com contexto, personas, mensagens e KPIs.",
    tip: "Inclui recomendações em português e inglês para times globais."
  },
  {
    title: "Aprovação e handoff",
    description: "Convide o time, colete comentários, gere versões e exporte para PDF, Notion ou Figma em um clique.",
    tip: "Integrações com Slack e email mantêm todos alinhados."
  }
];

const Workflow = () => (
  <section id="workflow" className="section">
    <div className="container" style={{ display: "grid", gap: "3rem" }}>
      <div style={{ maxWidth: "38rem" }}>
        <span className="badge">Como funciona</span>
        <h2 className="headline" style={{ fontSize: "clamp(2.25rem, 4vw, 3.2rem)", marginBottom: "1rem" }}>
          Um fluxo desenhado para reduzir retrabalho
        </h2>
        <p className="subheadline" style={{ margin: 0 }}>
          Automatize briefing do primeiro contato à entrega final, mantendo o time alinhado e o cliente satisfeito.
        </p>
      </div>
      <div className="grid">
        {steps.map((step, index) => (
          <article key={step.title} className="surface" style={{ display: "grid", gap: "1rem" }}>
            <span
              style={{
                width: "3rem",
                height: "3rem",
                borderRadius: "1rem",
                background: "rgba(37, 99, 235, 0.15)",
                color: "#1d4ed8",
                display: "grid",
                placeItems: "center",
                fontWeight: 700
              }}
            >
              {index + 1}
            </span>
            <h3 style={{ margin: 0 }}>{step.title}</h3>
            <p style={{ color: "#475569", margin: 0 }}>{step.description}</p>
            <p style={{ color: "#6366f1", margin: 0, fontWeight: 500 }}>{step.tip}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Workflow;
