import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { fetchProfile, login, LoginPayload, register, RegisterPayload } from "../api/auth";
import { useAuthStore } from "../store/auth";

export const useLogin = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (payload: LoginPayload) => login(payload),
    onSuccess: async (data, variables) => {
      setAuth(data.access_token, variables.email);
      navigate("/app");
    }
  });
};

export const useRegister = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: (payload: RegisterPayload) => register(payload),
    onSuccess: () => navigate("/login")
  });
};

export const useProfile = () => {
  const token = useAuthStore((state) => state.token);
  const setProfile = useAuthStore((state) => state.setProfile);
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const profile = await fetchProfile();
      setProfile(profile.full_name ?? profile.email);
      return profile;
    },
    enabled: !!token
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  return () => {
    logout();
    queryClient.clear();
    navigate("/");
  };
};
