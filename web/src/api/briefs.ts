import { api } from "./client";

export type BriefPayload = {
  title: string;
  product: string;
  audience: string;
  tone: string;
  objectives: string;
  deliverables: string;
  generated_brief?: string;
};

export type Brief = BriefPayload & {
  id: number;
  created_at: string;
  updated_at: string;
};

export type BriefPreview = BriefPayload & {
  id?: number;
  created_at: string;
  updated_at: string;
};

export const listBriefs = async () => {
  const { data } = await api.get<Brief[]>("/briefs");
  return data;
};

export const createBrief = async (payload: BriefPayload) => {
  const { data } = await api.post<Brief>("/briefs", payload);
  return data;
};

export const generateBrief = async (payload: BriefPayload) => {
  const { data } = await api.post<BriefPreview>("/briefs/generate", payload);
  return data;
};

export const getBrief = async (id: number) => {
  const { data } = await api.get<Brief>(`/briefs/${id}`);
  return data;
};

export const updateBrief = async (id: number, payload: Partial<BriefPayload>) => {
  const { data } = await api.put<Brief>(`/briefs/${id}`, payload);
  return data;
};

export const deleteBrief = async (id: number) => {
  await api.delete(`/briefs/${id}`);
};
