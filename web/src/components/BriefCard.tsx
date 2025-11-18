import { Link } from "react-router-dom";

import { Brief } from "../api/briefs";

type BriefCardProps = {
  brief: Brief;
  onDelete?: (id: number) => void;
  deleting?: boolean;
};

const BriefCard = ({ brief, onDelete, deleting }: BriefCardProps) => {
  const created = new Date(brief.created_at).toLocaleDateString("pt-BR");

  const excerpt = brief.generated_brief
    ? `${brief.generated_brief.slice(0, 160)}...`
    : "Brief sem conteúdo gerado.";

  return (
    <div className="card" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <div>
        <h3 style={{ margin: 0 }}>{brief.title}</h3>
        <small style={{ color: "#64748b" }}>Criado em {created}</small>
      </div>
      <p style={{ color: "#475569", flex: 1 }}>{excerpt}</p>
      <div style={{ display: "flex", gap: "0.75rem" }}>
        <Link to={`/app/briefs/${brief.id}`} className="btn" style={{ flex: 1, textAlign: "center" }}>
          Ver detalhes
        </Link>
        {onDelete && (
          <button
            onClick={() => onDelete(brief.id)}
            style={{
              flex: 1,
              borderRadius: "0.75rem",
              border: "1px solid #ef4444",
              background: "rgba(239,68,68,0.08)",
              color: "#b91c1c",
              fontWeight: 600
            }}
            disabled={deleting}
          >
            {deleting ? "Removendo..." : "Excluir"}
          </button>
        )}
      </div>
    </div>
  );
};

export default BriefCard;
