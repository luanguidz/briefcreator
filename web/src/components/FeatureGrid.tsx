const features = [
  {
    icon: "🧠",
    title: "Templates inteligentes",
    description: "Modelos prontos para marketing, produto, UX e paid media com prompts orientados por melhores práticas."
  },
  {
    icon: "🤝",
    title: "Colaboração em tempo real",
    description: "Comentários em bloco, aprovações por etapa e registro automático das alterações realizadas."
  },
  {
    icon: "🔗",
    title: "Integrações sem esforço",
    description: "Conecte CRM, Notion, Slack e Sheets para preencher dados automaticamente e notificar seu time."
  },
  {
    icon: "🛡️",
    title: "Governança e compliance",
    description: "Controle de permissões, log de auditoria e SSO para atender clientes enterprise com segurança."
  }
];

const FeatureGrid = () => (
  <section id="features" className="section section--muted">
    <div className="container">
      <div style={{ textAlign: "center", marginBottom: "3.25rem" }}>
        <span className="badge" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>
          Plataforma end-to-end para squads criativos
        </span>
        <h2 className="headline" style={{ fontSize: "clamp(2.25rem, 4vw, 2.9rem)", margin: 0 }}>Solução completa do discovery à aprovação</h2>
        <p className="subheadline" style={{ margin: "1rem auto 0", maxWidth: "42rem" }}>
          Garanta padronização, reduza retrabalho e acelere a entrega de campanhas com um hub único para dados, briefing e feedback.
        </p>
      </div>
      <div className="grid grid-2">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="surface"
            style={{ display: "grid", gap: "1rem", alignContent: "start", minHeight: "230px" }}
          >
            <span style={{ fontSize: "2rem" }} role="img" aria-hidden="true">
              {feature.icon}
            </span>
            <h3 style={{ margin: 0 }}>{feature.title}</h3>
            <p style={{ color: "#475569", margin: 0 }}>{feature.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default FeatureGrid;
