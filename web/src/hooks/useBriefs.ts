import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  Brief,
  BriefPayload,
  BriefPreview,
  createBrief,
  deleteBrief,
  generateBrief,
  getBrief,
  listBriefs,
  updateBrief
} from "../api/briefs";

export const useBriefList = () =>
  useQuery({
    queryKey: ["briefs"],
    queryFn: () => listBriefs()
  });

export const useGenerateBrief = () =>
  useMutation<BriefPreview, unknown, BriefPayload>({
    mutationFn: (payload: BriefPayload) => generateBrief(payload)
  });

export const useCreateBrief = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: BriefPayload) => createBrief(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["briefs"] })
  });
};

export const useBriefDetail = (id: number) =>
  useQuery({
    queryKey: ["briefs", id],
    queryFn: () => getBrief(id),
    enabled: !!id
  });

export const useUpdateBrief = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<BriefPayload>) => updateBrief(id, payload),
    onSuccess: (data: Brief) => {
      queryClient.invalidateQueries({ queryKey: ["briefs"] });
      queryClient.setQueryData(["briefs", id], data);
    }
  });
};

export const useDeleteBrief = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteBrief(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["briefs"] })
  });
};
