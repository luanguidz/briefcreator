const stats = [
  { value: "+12 mil", label: "briefings aprovados" },
  { value: "3x", label: "mais rápido que planilhas" },
  { value: "98%", label: "satisfação dos clientes" },
  { value: "24h", label: "onboarding completo" }
];

const Stats = () => (
  <section className="section section--tight" aria-label="Indicadores de impacto">
    <div className="container stat-grid">
      {stats.map((stat) => (
        <div key={stat.label} className="stat-card">
          <h3>{stat.value}</h3>
          <p>{stat.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Stats;
