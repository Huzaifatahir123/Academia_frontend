import {api} from "@/lib/utils";
import type { loginFormData } from "./schemas/loginForm";
import type { AuthUser } from "./store/auth.store";

export async function loginForm(formData: loginFormData) {

       const response = await api.post("/auth/login", formData);

       return response;
}

export async function getCurrentUser(): Promise<AuthUser> {
  const response = await api.get<{ user: AuthUser }>("/auth/me");

  return response.data.user;
}