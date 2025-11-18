import { Link } from "react-router-dom";

const navigationCards = [
  {
    title: "Gerar briefing agora",
    description: "Inicie com o formulário inteligente e receba um rascunho guiado pela IA.",
    cta: "Ir para o dashboard",
    link: "/app",
    badge: "Produção",
    color: "#1d4ed8"
  },
  {
    title: "Conhecer recursos",
    description: "Veja como os fluxos de discovery, aprovação e versionamento funcionam.",
    cta: "Percorrer o tour",
    link: "#workflow",
    badge: "Tour guiado",
    color: "#7c3aed"
  },
  {
    title: "Planos e billing",
    description: "Compare limites, integrações e suporte antes de convidar o time.",
    cta: "Ver planos",
    link: "#pricing",
    badge: "SaaS",
    color: "#0ea5e9"
  },
  {
    title: "Entrar ou criar conta",
    description: "Acesse seu workspace ou comece um trial gratuito sem cartão de crédito.",
    cta: "Fazer login",
    link: "/login",
    badge: "Conta",
    color: "#f97316"
  }
];

const HomeNavigation = () => {
  return (
    <section className="section section--muted" aria-labelledby="navegacao-home">
      <div className="container">
        <div className="surface" style={{ padding: "2.5rem" }}>
          <div className="nav-panel__header">
            <div>
              <p className="badge" style={{ background: "rgba(15, 23, 42, 0.08)", color: "#0f172a" }}>
                <span role="img" aria-hidden="true">
                  🧭
                </span>
                Percurso guiado
              </p>
              <h2 id="navegacao-home" style={{ margin: "0.85rem 0 0.35rem", fontSize: "2rem" }}>
                Escolha o melhor caminho para começar
              </h2>
              <p style={{ color: "#475569", maxWidth: "720px" }}>
                Descubra rapidamente onde clicar: geração de briefing, tour dos recursos ou comparativo de planos.
                Tudo pronto para desktop e mobile, com navegação suave e acessível.
              </p>
            </div>
            <div className="nav-panel__cta">
              <span style={{ color: "#22c55e", fontWeight: 700 }}>✔</span>
              <small>Interface responsiva e ancorada na home</small>
            </div>
          </div>
          <div className="nav-grid">
            {navigationCards.map((card) => (
              <Link key={card.title} to={card.link} className="nav-card">
                <div className="nav-card__badge" style={{ background: card.color }}>
                  {card.badge}
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="nav-card__cta">{card.cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeNavigation;
