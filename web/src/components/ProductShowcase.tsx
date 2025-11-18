const flows = [
  {
    title: "Discovery guiado",
    description: "Perguntas inteligentes adaptam-se ao tipo de entrega e consolidam respostas em um só lugar.",
    tag: "Pesquisa"
  },
  {
    title: "Rascunho instantâneo",
    description: "A IA gera um briefing estruturado com objetivos, público, mensagem-chave e recomendações de KPI.",
    tag: "IA aplicada"
  },
  {
    title: "Colaboração e versões",
    description: "Compartilhe com o time, gere novas versões e mantenha o histórico sempre acessível.",
    tag: "Workflow"
  }
];

const ProductShowcase = () => {
  return (
    <section className="section" aria-labelledby="exemplo-produto">
      <div className="container">
        <div className="showcase">
          <div>
            <p className="badge" style={{ background: "rgba(124, 58, 237, 0.1)", color: "#7c3aed" }}>
              Prévia do produto
            </p>
            <h2 id="exemplo-produto" style={{ margin: "1rem 0 0.5rem", fontSize: "2.1rem" }}>
              Visual moderno, responsivo e pensado para squads
            </h2>
            <p style={{ color: "#475569", maxWidth: "640px" }}>
              Combinação de cards, timeline e painel lateral que se ajusta a tablets e telas grandes. Navegue entre etapas
              sem perder contexto.
            </p>
            <ul className="timeline">
              {flows.map((flow) => (
                <li key={flow.title}>
                  <span>{flow.tag}</span>
                  <div>
                    <strong>{flow.title}</strong>
                    <p>{flow.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="showcase__panel">
            <div className="showcase__window">
              <div className="showcase__window-header">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
                <div className="badge" style={{ marginLeft: "auto" }}>
                  Responsivo
                </div>
              </div>
              <div className="showcase__content">
                <div className="showcase__sidebar">
                  <p>Etapas</p>
                  <ol>
                    <li className="active">Briefing base</li>
                    <li>Versões geradas</li>
                    <li>Aprovação</li>
                    <li>Entrega</li>
                  </ol>
                  <button className="outline-btn" style={{ width: "100%", marginTop: "1rem" }}>
                    Criar novo
                  </button>
                </div>
                <div className="showcase__main">
                  <header>
                    <p className="badge" style={{ background: "rgba(37, 99, 235, 0.12)", color: "#1d4ed8" }}>
                      Versão 1.3
                    </p>
                    <h3>Campanha Black Friday</h3>
                    <p className="subheadline" style={{ margin: 0, fontSize: "0.95rem" }}>
                      Dados do discovery combinados com insights da IA em um só painel.
                    </p>
                  </header>
                  <div className="showcase__cards">
                    <article>
                      <small>Objetivo</small>
                      <p>Aumentar em 25% os trials convertidos para assinatura.</p>
                    </article>
                    <article>
                      <small>Público</small>
                      <p>Clientes mid-market SaaS avaliando upgrade anual.</p>
                    </article>
                    <article>
                      <small>Mensagem</small>
                      <p>"Zero setup, performance imediata e onboarding assistido."</p>
                    </article>
                  </div>
                  <div className="showcase__footer">
                    <div>
                      <strong>Pronto para handoff</strong>
                      <p>Exportação em PDF, HTML ou link compartilhável.</p>
                    </div>
                    <button className="btn" style={{ padding: "0.8rem 1.4rem" }}>
                      Experimentar agora
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
