import { useState } from "react";

import Navbar from "../components/Navbar";
import BriefForm from "../components/BriefForm";
import BriefCard from "../components/BriefCard";
import { useBriefList, useCreateBrief, useDeleteBrief, useGenerateBrief } from "../hooks/useBriefs";
import { useProfile } from "../hooks/useAuth";
import { BriefPayload } from "../api/briefs";

const DashboardPage = () => {
  const { data: briefs, isLoading } = useBriefList();
  useProfile();
  const generateMutation = useGenerateBrief();
  const createMutation = useCreateBrief();
  const deleteMutation = useDeleteBrief();
  const [generatedBrief, setGeneratedBrief] = useState<string | null>(null);
  const [lastInput, setLastInput] = useState<BriefPayload | null>(null);

  const handleGenerate = (values: BriefPayload) => {
    setLastInput(values);
    setGeneratedBrief(null);
    generateMutation.mutate(values, {
      onSuccess: (brief) => setGeneratedBrief(brief.generated_brief ?? null)
    });
  };

  const handleCreate = (values: BriefPayload) => {
    createMutation.mutate(values, {
      onSuccess: (brief) => {
        setGeneratedBrief(brief.generated_brief ?? null);
        setLastInput(values);
      }
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Deseja excluir este briefing?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div>
      <Navbar />
      <main className="container" style={{ paddingBottom: "4rem" }}>
        <section style={{ padding: "2rem 0" }}>
          <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Seu cockpit de briefings</h1>
          <p style={{ color: "#475569" }}>
            Gere novos briefings ou refine um existente usando a inteligência BriefCreator.
          </p>
        </section>
        <section className="card" style={{ marginBottom: "2rem" }}>
          <h2 style={{ marginTop: 0 }}>Gerar briefing com IA</h2>
          <BriefForm
            onSubmit={handleGenerate}
            submitting={generateMutation.isPending}
            submitLabel="Gerar rascunho"
          />
          {(generatedBrief || generateMutation.isPending) && (
            <div style={{ marginTop: "2rem" }}>
              <h3>Prévia do briefing</h3>
              <div
                style={{
                  background: "#f1f5f9",
                  padding: "1.5rem",
                  borderRadius: "1rem",
                  whiteSpace: "pre-wrap",
                  lineHeight: 1.6
                }}
              >
                {generateMutation.isPending ? "Gerando rascunho com IA..." : generatedBrief}
              </div>
            </div>
          )}
          <button
            className="btn"
            style={{ marginTop: "1.5rem" }}
            onClick={() => {
              if (!generatedBrief) return;
              if (lastInput) {
                handleCreate({ ...lastInput, generated_brief: generatedBrief });
              }
            }}
            disabled={createMutation.isPending || !generatedBrief || !lastInput}
          >
            {createMutation.isPending ? "Salvando..." : "Salvar no meu workspace"}
          </button>
        </section>
        <section>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h2 style={{ margin: 0 }}>Briefings recentes</h2>
            <span style={{ color: "#64748b" }}>
              {isLoading ? "Carregando..." : `${briefs?.length ?? 0} briefings`}
            </span>
          </div>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            {(briefs ?? []).map((brief) => (
              <BriefCard
                key={brief.id}
                brief={brief}
                onDelete={handleDelete}
                deleting={deleteMutation.isPending}
              />
            ))}
          </div>
          {!isLoading && (briefs ?? []).length === 0 && (
            <p style={{ color: "#475569", marginTop: "1.5rem" }}>
              Você ainda não salvou nenhum briefing. Gere um novo e salve para compartilhar com o time.
            </p>
          )}
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
