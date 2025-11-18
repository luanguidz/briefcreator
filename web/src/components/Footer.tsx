import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div>
        <Link to="/" style={{ fontWeight: 700, fontSize: "1.15rem", color: "white" }}>
          BriefCreator
        </Link>
        <p style={{ margin: "1rem 0 0", color: "rgba(226,232,240,0.75)", maxWidth: "18rem" }}>
          Padronize seus briefings, integre seu time e entregue experiências marcantes com ajuda de IA.
        </p>
      </div>
      <div style={{ display: "grid", gap: "0.75rem" }}>
        <strong style={{ color: "white" }}>Produto</strong>
        <a href="#features">Recursos</a>
        <a href="#workflow">Como funciona</a>
        <a href="#pricing">Planos</a>
      </div>
      <div style={{ display: "grid", gap: "0.75rem" }}>
        <strong style={{ color: "white" }}>Empresa</strong>
        <a href="mailto:contato@briefcreator.com">Contato</a>
        <a href="#faq">Suporte</a>
        <Link to="/login">Área do cliente</Link>
      </div>
      <div style={{ display: "grid", gap: "0.75rem" }}>
        <strong style={{ color: "white" }}>Recursos</strong>
        <a href="https://briefcreator.com/blog" rel="noreferrer" target="_blank">
          Blog
        </a>
        <a href="https://briefcreator.com/webinars" rel="noreferrer" target="_blank">
          Webinars
        </a>
        <a href="https://briefcreator.com/parceiros" rel="noreferrer" target="_blank">
          Programa de parceiros
        </a>
      </div>
    </div>
    <div style={{ marginTop: "3rem", borderTop: "1px solid rgba(148,163,184,0.25)", paddingTop: "1.5rem" }}>
      <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "space-between" }}>
        <p style={{ margin: 0 }}>
          © {new Date().getFullYear()} BriefCreator. Todos os direitos reservados.
        </p>
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
          <a href="#">Política de privacidade</a>
          <a href="#">Termos de uso</a>
          <a href="#">Status</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
