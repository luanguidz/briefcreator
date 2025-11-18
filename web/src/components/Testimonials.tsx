const testimonials = [
  {
    quote:
      "O BriefCreator reduziu de 3 dias para poucas horas o tempo que levávamos para consolidar informações de discovery.",
    name: "Júlia Mendes",
    role: "Head de Marketing · Aurora Labs"
  },
  {
    quote:
      "Agora temos uma visão única do briefing, com versões aprovadas e contexto completo para o time de criação.",
    name: "Rafael Lima",
    role: "Diretor de Criação · Estúdio Norte"
  },
  {
    quote:
      "Os clientes amam receber um briefing tão organizado e visual. A experiência de onboarding evoluiu muito.",
    name: "Ana Pereira",
    role: "COO · Agência Prisma"
  }
];

const Testimonials = () => (
  <section className="section" style={{ background: "linear-gradient(135deg, #1e293b, #0f172a)" }}>
    <div className="container" style={{ color: "white", display: "grid", gap: "2.5rem" }}>
      <div style={{ maxWidth: "38rem" }}>
        <span className="badge" style={{ background: "rgba(255,255,255,0.1)", color: "white" }}>
          Feedbacks reais
        </span>
        <h2 className="headline" style={{ marginBottom: "1rem", color: "white" }}>
          Equipes criativas de todos os portes confiam no BriefCreator
        </h2>
        <p style={{ margin: 0, color: "rgba(226,232,240,0.8)", fontSize: "1.05rem" }}>
          Mais de 800 times utilizam a plataforma para padronizar briefings e acelerar aprovações.
        </p>
      </div>
      <div className="grid grid-3">
        {testimonials.map((testimonial) => (
          <figure key={testimonial.name} className="surface surface--muted testimonial">
            <blockquote style={{ margin: 0, fontSize: "1.1rem", lineHeight: 1.6 }}>{testimonial.quote}</blockquote>
            <figcaption>
              <cite>{testimonial.name}</cite>
              <p style={{ margin: "0.35rem 0 0", color: "rgba(226,232,240,0.75)" }}>{testimonial.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
