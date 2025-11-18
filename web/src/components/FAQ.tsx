const faqs = [
  {
    question: "Preciso de cartão para testar?",
    answer: "Não. O teste é gratuito por 14 dias com todas as funcionalidades do plano Studio."
  },
  {
    question: "Posso convidar clientes externos?",
    answer: "Sim. Você pode compartilhar o briefing com links protegidos por senha e controlar permissões por papel."
  },
  {
    question: "Quais integrações estão disponíveis?",
    answer: "Oferecemos integrações nativas com HubSpot, RD Station, Slack, Notion e exportação para Figma."
  },
  {
    question: "Existe suporte em português?",
    answer: "Nos planos Studio e Enterprise você conta com suporte prioritário e treinamento em português."
  }
];

const FAQ = () => (
  <section id="faq" className="section section--muted">
    <div className="container" style={{ display: "grid", gap: "2.5rem" }}>
      <div style={{ maxWidth: "36rem" }}>
        <span className="badge">Dúvidas frequentes</span>
        <h2 className="headline" style={{ fontSize: "clamp(2.25rem, 4vw, 2.9rem)", marginBottom: "1rem" }}>
          Tudo o que você precisa para começar hoje
        </h2>
        <p className="subheadline" style={{ margin: 0 }}>
          Se não encontrar sua resposta, nossa equipe está pronta para ajudar pelo chat ou email.
        </p>
      </div>
      <div className="grid">
        {faqs.map((faq) => (
          <article key={faq.question} className="faq-item">
            <h3>{faq.question}</h3>
            <p style={{ margin: 0, color: "#475569" }}>{faq.answer}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default FAQ;
