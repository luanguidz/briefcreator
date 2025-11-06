const plans = [
  {
    name: "Starter",
    price: "R$ 79/mês",
    description: "Ideal para freelancers e consultores.",
    features: [
      "Briefings ilimitados",
      "2 espaços de cliente",
      "Exportação em PDF"
    ]
  },
  {
    name: "Studio",
    price: "R$ 249/mês",
    description: "Para agências em crescimento.",
    features: [
      "10 espaços de cliente",
      "Aprovações colaborativas",
      "Integração CRM"
    ]
  },
  {
    name: "Enterprise",
    price: "Fale com vendas",
    description: "Escala com compliance e suporte dedicado.",
    features: [
      "Onboarding assistido",
      "SSO e SCIM",
      "Treinamento customizado"
    ]
  }
];

const Pricing = () => (
  <section id="planos" style={{ padding: "4rem 0", background: "white" }}>
    <div className="container">
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "2.25rem", marginBottom: "0.75rem" }}>Planos flexíveis para seu time</h2>
        <p style={{ color: "#475569" }}>Teste por 14 dias grátis. Cancele quando quiser.</p>
      </div>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        {plans.map((plan) => (
          <div key={plan.name} className="card" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <h3>{plan.name}</h3>
            <strong style={{ fontSize: "1.5rem" }}>{plan.price}</strong>
            <p style={{ color: "#475569", minHeight: "3rem" }}>{plan.description}</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.5rem", color: "#1e293b" }}>
              {plan.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
            <button className="btn" style={{ marginTop: "auto" }}>
              Começar
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;
