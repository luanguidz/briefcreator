import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import { useBriefDetail, useGenerateBrief, useUpdateBrief } from "../hooks/useBriefs";
import { BriefPayload } from "../api/briefs";

const BriefDetailPage = () => {
  const params = useParams();
  const id = Number(params.id);
  const { data: brief, isLoading } = useBriefDetail(id);
  const updateMutation = useUpdateBrief(id);
  const generateMutation = useGenerateBrief();

  const handleRegenerate = () => {
    if (!brief) return;
    const payload: BriefPayload = {
      title: brief.title,
      product: brief.product,
      audience: brief.audience,
      tone: brief.tone,
      objectives: brief.objectives,
      deliverables: brief.deliverables
    };
    generateMutation.mutate(payload, {
      onSuccess: (generated) => {
        updateMutation.mutate({ generated_brief: generated.generated_brief });
      }
    });
  };

  return (
    <div>
      <Navbar />
      <main className="container" style={{ padding: "3rem 0" }}>
        {isLoading && <p>Carregando...</p>}
        {!isLoading && brief && (
          <article className="card" style={{ display: "grid", gap: "1rem" }}>
            <header>
              <h1 style={{ margin: 0 }}>{brief.title}</h1>
              <small style={{ color: "#64748b" }}>
                Atualizado em {new Date(brief.updated_at).toLocaleString("pt-BR")}
              </small>
            </header>
            <section>
              <h2>Briefing completo</h2>
              <div style={{ background: "#f8fafc", padding: "1.5rem", borderRadius: "1rem", whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
                {generateMutation.isPending ? "Gerando nova versão..." : brief.generated_brief}
              </div>
            </section>
            <section style={{ display: "grid", gap: "0.5rem", color: "#475569" }}>
              <strong>Contexto do produto</strong>
              <span>{brief.product}</span>
              <strong>Público-alvo</strong>
              <span>{brief.audience}</span>
              <strong>Tom de voz</strong>
              <span>{brief.tone}</span>
              <strong>Entregáveis</strong>
              <span>{brief.deliverables}</span>
            </section>
            <button
              className="btn"
              onClick={handleRegenerate}
              disabled={updateMutation.isPending || generateMutation.isPending}
            >
              {generateMutation.isPending || updateMutation.isPending ? "Gerando..." : "Gerar nova versão"}
            </button>
          </article>
        )}
      </main>
    </div>
  );
};

export default BriefDetailPage;
