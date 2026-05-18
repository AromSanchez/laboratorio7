import { api } from "../api/axios"
import { type User } from "../types/auth"

export interface AuthResponse {
  token: string
  user: User
}

export async function loginRequest(email: string, password: string) {
  const res = await api.post<AuthResponse>("/auth/login", {
    email,
    password,
  })

  return res.data
}

export async function registerRequest(
  name: string,
  email: string,
  password: string
) {
  const res = await api.post("/auth/register", {
    name,
    email,
    password,
  })

  return res.data
}