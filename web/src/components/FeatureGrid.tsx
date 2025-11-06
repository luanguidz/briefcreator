const features = [
  {
    title: "Templates inteligentes",
    description: "Modelos prontos para marketing, produto, UX e campanhas de paid media. Personalize em segundos."
  },
  {
    title: "Colaboração em tempo real",
    description: "Comentários, versões e aprovações com histórico completo para manter todos alinhados."
  },
  {
    title: "Integração com CRM",
    description: "Conecte seu CRM ou planilha e importe dados automaticamente para briefings consistentes."
  }
];

const FeatureGrid = () => (
  <section id="recursos" style={{ padding: "4rem 0" }}>
    <div className="container">
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "2.25rem", marginBottom: "0.75rem" }}>Solução completa para agências e squads</h2>
        <p style={{ color: "#475569" }}>
          Automatize o discovery com clientes, reduza retrabalho e escale entregas consistentes.
        </p>
      </div>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
        {features.map((feature) => (
          <div key={feature.title} className="card">
            <h3>{feature.title}</h3>
            <p style={{ color: "#475569" }}>{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeatureGrid;
