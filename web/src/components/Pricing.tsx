const plans = [
  {
    name: "Starter",
    price: "R$ 79/mês",
    description: "Para profissionais independentes que precisam de agilidade.",
    cta: "Começar agora",
    features: [
      "Briefings ilimitados",
      "2 espaços de clientes",
      "Exportação em PDF"
    ]
  },
  {
    name: "Studio",
    price: "R$ 249/mês",
    description: "O pacote completo para squads e agências em crescimento.",
    highlight: "Mais popular",
    cta: "Experimentar grátis",
    features: [
      "10 espaços de clientes",
      "Aprovação colaborativa",
      "Integração CRM & Slack",
      "Modelos personalizados"
    ]
  },
  {
    name: "Enterprise",
    price: "Fale com vendas",
    description: "Recursos avançados, governança e suporte dedicado.",
    cta: "Falar com vendas",
    features: [
      "Onboarding assistido",
      "SSO, SCIM e auditoria",
      "Ambiente dedicado",
      "SLA 99,9%"
    ]
  }
];

const Pricing = () => (
  <section id="pricing" className="section">
    <div className="container" style={{ display: "grid", gap: "3rem" }}>
      <div style={{ textAlign: "center" }}>
        <span className="badge" style={{ justifyContent: "center", marginBottom: "1.5rem" }}>
          Teste gratuito por 14 dias
        </span>
        <h2 className="headline" style={{ fontSize: "clamp(2.25rem, 4vw, 3rem)", marginBottom: "1rem" }}>
          Planos flexíveis para cada estágio da sua operação
        </h2>
        <p className="subheadline" style={{ margin: "0 auto", maxWidth: "40rem" }}>
          Cancele quando quiser. Descontos progressivos para times com mais de 20 lugares.
        </p>
      </div>
      <div className="pricing-grid">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`pricing-card${plan.highlight ? " pricing-card--highlight" : ""}`}
            style={plan.highlight ? { color: "white" } : undefined}
          >
            {plan.highlight && (
              <span
                style={{
                  alignSelf: "flex-start",
                  background: "rgba(255,255,255,0.2)",
                  color: "white",
                  padding: "0.4rem 1rem",
                  borderRadius: "999px",
                  fontWeight: 600
                }}
              >
                {plan.highlight}
              </span>
            )}
            <div>
              <h3 style={{ margin: 0 }}>{plan.name}</h3>
              <p style={{ fontSize: "2rem", fontWeight: 700, margin: "0.75rem 0" }}>{plan.price}</p>
              <p style={{ margin: 0, color: plan.highlight ? "rgba(255,255,255,0.85)" : "#475569" }}>{plan.description}</p>
            </div>
            <ul style={{ color: plan.highlight ? "rgba(255,255,255,0.95)" : "#1e293b" }}>
              {plan.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
            <button className="btn" style={plan.highlight ? { background: "white", color: "#1d4ed8" } : undefined}>
              {plan.cta}
            </button>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;
