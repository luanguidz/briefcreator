import Hero from "../components/Hero";
import FeatureGrid from "../components/FeatureGrid";
import Pricing from "../components/Pricing";
import Navbar from "../components/Navbar";

const LandingPage = () => {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <FeatureGrid />
        <Pricing />
        <section id="demonstacao" style={{ padding: "4rem 0", background: "#0f172a", color: "white" }}>
          <div className="container" style={{ display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            <div>
              <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Demonstração guiada</h2>
              <p style={{ color: "#cbd5f5" }}>
                Veja como times de growth, produto e branding usam o BriefCreator AI para padronizar processos e entregar campanhas com mais velocidade.
              </p>
            </div>
            <div className="card" style={{ background: "rgba(148,163,184,0.12)", color: "white", border: "1px solid rgba(148,163,184,0.2)" }}>
              <p>
                "Conseguimos reduzir 3 dias de trabalho no discovery com clientes e a aprovação de campanhas ficou muito mais rápida." — Júlia, líder de marketing na AuroraLabs.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer style={{ padding: "2rem 0", textAlign: "center", color: "#64748b" }}>
        © {new Date().getFullYear()} BriefCreator AI. Todos os direitos reservados.
      </footer>
    </div>
  );
};

export default LandingPage;
