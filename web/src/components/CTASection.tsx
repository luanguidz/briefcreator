import { Link } from "react-router-dom";

const CTASection = () => (
  <section className="section" style={{ paddingBottom: "6rem" }}>
    <div
      className="container surface"
      style={{
        textAlign: "center",
        background: "linear-gradient(135deg, rgba(37,99,235,0.12), rgba(124,58,237,0.12))",
        border: "1px solid rgba(148,163,184,0.25)"
      }}
    >
      <h2 className="headline" style={{ marginBottom: "1rem" }}>
        Pronto para elevar seus briefings ao padrão enterprise?
      </h2>
      <p className="subheadline" style={{ margin: "0 auto 2.5rem", color: "#334155" }}>
        Experimente o BriefCreator gratuitamente, convide seu time e gere seu primeiro briefing em menos de 10 minutos.
      </p>
      <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
        <Link to="/register" className="btn">
          Criar conta agora
        </Link>
        <a href="mailto:contato@briefcreator.com" className="outline-btn">
          Falar com especialista
        </a>
      </div>
    </div>
  </section>
);

export default CTASection;
