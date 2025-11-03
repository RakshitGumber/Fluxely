import { create } from "zustand";
import { api } from "@/api";

interface User {
  id: number;
  email: string;
  username?: string;
  is_active: boolean;
  is_superuser: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    username?: string
  ) => Promise<void>;
  logout: () => void;
  fetchMe: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem("token"),
  loading: false,

  login: async (email, password) => {
    set({ loading: true });
    try {
      const formData = new URLSearchParams();
      formData.append("username", email);
      formData.append("password", password);

      const res = await api.post("/auth/login", formData);
      localStorage.setItem("token", res.data.access_token);
      set({ token: res.data.access_token });
      await useAuthStore.getState().fetchMe();
    } finally {
      set({ loading: false });
    }
  },

  register: async (email, password, username) => {
    set({ loading: true });
    try {
      await api.post("/auth/register", { email, password, username });
      await useAuthStore.getState().login(email, password);
    } finally {
      set({ loading: false });
    }
  },

  fetchMe: async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const res = await api.get("/users/me");
      set({ user: res.data });
    } catch {
      set({ token: null, user: null });
      localStorage.removeItem("token");
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ token: null, user: null });
  },
}));
