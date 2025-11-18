import { useForm } from "react-hook-form";

import { BriefPayload } from "../api/briefs";

export type BriefFormProps = {
  defaultValues?: Partial<BriefPayload>;
  onSubmit: (values: BriefPayload) => void;
  submitting?: boolean;
  submitLabel?: string;
};

const BriefForm = ({ defaultValues, onSubmit, submitting, submitLabel }: BriefFormProps) => {
  const { register, handleSubmit } = useForm<BriefPayload>({
    defaultValues: {
      title: "",
      product: "",
      audience: "",
      tone: "",
      objectives: "",
      deliverables: "",
      ...defaultValues
    }
  });

  return (
    <form className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }} onSubmit={handleSubmit(onSubmit)}>
      <div style={{ gridColumn: "1 / -1" }}>
        <label style={{ display: "block", fontWeight: 600, marginBottom: "0.5rem" }}>Título</label>
        <input placeholder="Nome do projeto" {...register("title", { required: true })} />
      </div>
      <div>
        <label style={{ display: "block", fontWeight: 600, marginBottom: "0.5rem" }}>Produto/Serviço</label>
        <input placeholder="O que será divulgado?" {...register("product", { required: true })} />
      </div>
      <div>
        <label style={{ display: "block", fontWeight: 600, marginBottom: "0.5rem" }}>Público-alvo</label>
        <input placeholder="Quem queremos impactar?" {...register("audience", { required: true })} />
      </div>
      <div>
        <label style={{ display: "block", fontWeight: 600, marginBottom: "0.5rem" }}>Tom de voz</label>
        <input placeholder="Ex: Inspirador, técnico, informal" {...register("tone", { required: true })} />
      </div>
      <div style={{ gridColumn: "1 / -1" }}>
        <label style={{ display: "block", fontWeight: 600, marginBottom: "0.5rem" }}>Objetivos</label>
        <textarea rows={3} placeholder="Metas e KPIs" {...register("objectives", { required: true })} />
      </div>
      <div style={{ gridColumn: "1 / -1" }}>
        <label style={{ display: "block", fontWeight: 600, marginBottom: "0.5rem" }}>Entregáveis</label>
        <textarea rows={3} placeholder="Quais peças serão produzidas?" {...register("deliverables", { required: true })} />
      </div>
      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end" }}>
        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? "Gerando..." : submitLabel ?? "Gerar briefing"}
        </button>
      </div>
    </form>
  );
};

export default BriefForm;
